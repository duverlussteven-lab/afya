-- ETAPE 2a : table ne contenant que les champs publics, remplie automatiquement.
create table if not exists public.public_profiles (
  id uuid primary key references public.profiles(id) on delete cascade,
  first_name text,
  avatar_url text,
  role text not null default 'user'   -- sert au badge ADMIN / MOD sous les reponses
);
alter table public.public_profiles enable row level security;

create index if not exists reviews_user_id_idx on public.reviews(user_id);
create index if not exists review_replies_author_id_idx on public.review_replies(author_id);

-- Visible : soi-meme, l'equipe, et les auteurs d'un avis visible ou d'une reponse.
-- Un visiteur ne peut donc pas lister tous les inscrits.
create policy public_profiles_select on public.public_profiles
  for select to anon, authenticated
  using (
    id = (select auth.uid())
    or (select private.is_staff())
    or exists (select 1 from public.reviews r where r.user_id = public_profiles.id and r.is_approved)
    or exists (select 1 from public.review_replies rr where rr.author_id = public_profiles.id)
  );

revoke all on public.public_profiles from anon, authenticated;
grant select on public.public_profiles to anon, authenticated;

create or replace function private.clean_avatar_url(u text) returns text
language sql immutable set search_path = ''
as $$ select case when length(u) <= 1000 and u ~ '^https://[^[:space:]"''<>()\\]+$' then u end $$;
revoke all on function private.clean_avatar_url(text) from public;

create or replace function private.sync_public_profile() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.public_profiles (id, first_name, avatar_url, role)
  values (new.id, left(new.first_name, 50), private.clean_avatar_url(new.avatar_url), coalesce(new.role, 'user'))
  on conflict (id) do update
    set first_name = excluded.first_name, avatar_url = excluded.avatar_url, role = excluded.role;
  return null;
end;
$$;
revoke all on function private.sync_public_profile() from public;

drop trigger if exists trg_sync_public_profile on public.profiles;
create trigger trg_sync_public_profile
  after insert or update on public.profiles
  for each row execute function private.sync_public_profile();

insert into public.public_profiles (id, first_name, avatar_url, role)
select id, left(first_name, 50), private.clean_avatar_url(avatar_url), coalesce(role, 'user') from public.profiles
on conflict (id) do update
  set first_name = excluded.first_name, avatar_url = excluded.avatar_url, role = excluded.role;

-- Le prenom saisi a l'inscription est enregistre (sinon le site affichait le debut de l'e-mail).
-- Seul le prenom est lu : le role n'est jamais pris dans les donnees d'inscription.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, email, first_name)
  values (new.id, new.email, left(nullif(trim(new.raw_user_meta_data->>'first_name'), ''), 50));
  return new;
end;
$$;
