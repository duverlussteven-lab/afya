-- ETAPE 1 : personne ne peut s'attribuer un role eleve.
-- Schema "private" : non expose par l'API Supabase.
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to anon, authenticated, service_role;

-- Role du visiteur courant. SECURITY DEFINER : evite la recursion infinie dans les policies de profiles.
create or replace function private.user_role() returns text
language sql stable security definer set search_path = ''
as $$ select p.role from public.profiles p where p.id = (select auth.uid()) $$;

create or replace function private.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select coalesce(private.user_role() in ('admin','super_admin'), false) $$;

create or replace function private.is_staff() returns boolean
language sql stable security definer set search_path = ''
as $$ select coalesce(private.user_role() in ('moderator','admin','super_admin'), false) $$;

revoke all on function private.user_role(), private.is_admin(), private.is_staff() from public;
grant execute on function private.user_role(), private.is_admin(), private.is_staff() to anon, authenticated, service_role;

-- SECURITY INVOKER volontaire : current_user doit rester le vrai role de l'appelant.
create or replace function private.guard_profile_role() returns trigger
language plpgsql set search_path = ''
as $$
declare
  caller_role text;
begin
  if tg_op = 'UPDATE' and new.role is not distinct from old.role then
    return new;
  end if;
  if tg_op = 'INSERT' and coalesce(new.role, 'user') = 'user' then
    return new;
  end if;

  -- Editeur SQL, service_role : pas d'utilisateur connecte, et pas un appel de l'API publique.
  if auth.uid() is null and current_user not in ('anon', 'authenticated') then
    return new;
  end if;

  caller_role := private.user_role();

  if caller_role = 'super_admin' then
    return new;
  end if;

  if tg_op = 'UPDATE'
     and caller_role = 'admin'
     and old.id is distinct from auth.uid()
     and coalesce(old.role, 'user') in ('user', 'moderator')
     and new.role in ('user', 'moderator') then
    return new;
  end if;

  raise exception 'Changement de role refuse' using errcode = '42501';
end;
$$;
revoke all on function private.guard_profile_role() from public;

drop trigger if exists trg_guard_profile_role on public.profiles;
create trigger trg_guard_profile_role
  before insert or update on public.profiles
  for each row execute function private.guard_profile_role();
