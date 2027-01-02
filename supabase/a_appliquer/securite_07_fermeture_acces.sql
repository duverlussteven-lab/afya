-- ETAPE 2b + 6 : A APPLIQUER SEULEMENT APRES LA MISE EN LIGNE DU NOUVEAU CODE.
-- Ferme la lecture publique des profils et la liste des plans partages.

-- Profils : lecture par le proprietaire et les admins. Les policies passent par private.*
-- (jamais par une requete directe sur profiles) pour eviter la recursion infinie.
drop policy if exists "Profiles are viewable by everyone" on public.profiles;
drop policy if exists "Users can update own profile" on public.profiles;
drop policy if exists "Super admins can update any profile" on public.profiles;
drop policy if exists "Admins can update users and moderators" on public.profiles;
drop policy if exists "Super admins can delete any profile" on public.profiles;
drop policy if exists "Admins can delete users and moderators" on public.profiles;

create policy profiles_select on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select private.is_admin()));
create policy profiles_update on public.profiles for update to authenticated
  using (id = (select auth.uid()) or (select private.user_role()) = 'super_admin'
         or ((select private.user_role()) = 'admin' and role in ('user','moderator')))
  with check (id = (select auth.uid()) or (select private.user_role()) = 'super_admin'
         or ((select private.user_role()) = 'admin' and role in ('user','moderator')));
create policy profiles_delete on public.profiles for delete to authenticated
  using ((select private.user_role()) = 'super_admin'
         or ((select private.user_role()) = 'admin' and role in ('user','moderator')));

-- Plans partages : lecture publique uniquement via get_shared_plan(slug exact)
drop policy if exists "Anyone can read non-expired plans" on public.shared_plans;
create policy "Authors can read their plans" on public.shared_plans for select to authenticated
  using (author_id = (select auth.uid()));
alter table public.shared_plans
  add constraint shared_plans_slug_len check (char_length(slug) between 16 and 64),
  add constraint shared_plans_payload_size check (octet_length(payload::text) <= 500000);
