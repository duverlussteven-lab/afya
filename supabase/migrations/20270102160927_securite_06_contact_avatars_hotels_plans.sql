-- ETAPE 6 (partie sans impact sur le site actuel)

-- a) Plans partages : lecture par lien exact uniquement (l'ancien acces est ferme dans la migration 07)
create or replace function public.get_shared_plan(plan_slug text)
returns table (title text, city text, author_name text, is_multiday boolean, payload jsonb, view_count integer, expires_at timestamptz)
language sql stable security definer set search_path = ''
as $$
  select p.title, p.city, p.author_name, p.is_multiday, p.payload, p.view_count, p.expires_at
  from public.shared_plans p
  where p.slug = plan_slug and (p.expires_at is null or p.expires_at > now())
$$;
revoke all on function public.get_shared_plan(text) from public;
grant execute on function public.get_shared_plan(text) to anon, authenticated;

-- b) Contact : limites de longueur
alter table public.contact_messages
  add constraint contact_name_len check (char_length(name) between 2 and 100),
  add constraint contact_email_len check (char_length(email) <= 254 and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  add constraint contact_subject_len check (char_length(subject) between 1 and 100),
  add constraint contact_message_len check (char_length(message) between 10 and 5000);

drop policy if exists "anyone can insert contact message" on public.contact_messages;
create policy "anyone can insert contact message" on public.contact_messages
  for insert to anon, authenticated
  with check ((user_id is null or user_id = (select auth.uid())) and status = 'new' and replied_at is null);

-- Anti-spam : 5 messages/heure par connexion, 60/heure au total.
-- L'adresse IP n'est jamais stockee en clair (empreinte salee, effacee apres 24 h).
create table if not exists private.contact_salt (
  only_row boolean primary key default true check (only_row),
  salt text not null default gen_random_uuid()::text || gen_random_uuid()::text
);
insert into private.contact_salt default values on conflict do nothing;
create table if not exists private.contact_rate (
  sender text not null,
  created_at timestamptz not null default now()
);
create index if not exists contact_rate_idx on private.contact_rate (sender, created_at);
alter table private.contact_salt enable row level security;
alter table private.contact_rate enable row level security;

create or replace function private.limit_contact_messages() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  h jsonb := coalesce(nullif(current_setting('request.headers', true), '')::jsonb, '{}'::jsonb);
  ip text := coalesce(h->>'cf-connecting-ip', trim(split_part(h->>'x-forwarded-for', ',', 1)), 'inconnu');
  key text;
begin
  new.created_at := now();
  perform pg_advisory_xact_lock(hashtext('afya_contact_rate'));
  select encode(sha256(convert_to(s.salt || ip, 'UTF8')), 'hex') into key from private.contact_salt s;
  delete from private.contact_rate where created_at < now() - interval '24 hours';
  if (select count(*) from private.contact_rate r where r.sender = key and r.created_at > now() - interval '1 hour') >= 5
     or (select count(*) from private.contact_rate r where r.created_at > now() - interval '1 hour') >= 60 then
    raise exception 'Trop de messages envoyes, reessayez plus tard' using errcode = 'P0001';
  end if;
  insert into private.contact_rate (sender) values (key);
  return new;
end;
$$;
revoke all on function private.limit_contact_messages() from public;
drop trigger if exists trg_limit_contact_messages on public.contact_messages;
create trigger trg_limit_contact_messages
  before insert on public.contact_messages
  for each row execute function private.limit_contact_messages();

-- c) Avatars : 2 Mo max (limite deja affichee par le site), JPEG / PNG / WebP. Aucun avatar existant.
update storage.buckets
  set file_size_limit = 2097152, allowed_mime_types = array['image/jpeg','image/png','image/webp']
  where id = 'avatars';

-- d) Hotels : toujours rattaches a leur proprietaire (le site envoie toujours user_id)
drop policy if exists "Users insert own hotels" on public.hotels;
create policy "Users insert own hotels" on public.hotels
  for insert to authenticated with check (user_id = (select auth.uid()));
