-- ETAPE 3 : un utilisateur ne peut plus contourner la moderation.
create or replace function private.guard_review_fields() returns trigger
language plpgsql set search_path = ''
as $$
declare
  uid uuid := auth.uid();
begin
  -- Editeur SQL / service_role
  if uid is null and current_user not in ('anon', 'authenticated') then return new; end if;
  -- Admins, et moderateurs sur les avis des autres
  if private.is_admin() then return new; end if;
  if tg_op = 'UPDATE' and old.user_id is distinct from uid and private.is_staff() then return new; end if;

  if tg_op = 'INSERT' then
    new.is_approved := false;
    new.is_featured := false;
    new.helpful_count := 0;
    new.source := 'afya';
    new.replies_closed_by_staff := false;
    new.notifications_muted_by_staff := false;
    new.created_at := now();
    return new;
  end if;

  new.id := old.id;
  new.user_id := old.user_id;
  new.created_at := old.created_at;
  new.helpful_count := old.helpful_count;
  new.source := old.source;
  new.is_featured := old.is_featured;
  new.replies_closed_by_staff := old.replies_closed_by_staff;
  new.notifications_muted_by_staff := old.notifications_muted_by_staff;

  if (new.title, new.body, new.stars, new.trip_type, new.visit_date, new.related_restaurant_id, new.related_activity_id)
     is distinct from
     (old.title, old.body, old.stars, old.trip_type, old.visit_date, old.related_restaurant_id, old.related_activity_id) then
    new.is_approved := false;   -- contenu modifie : retour en moderation
    new.is_featured := false;
  else
    new.is_approved := old.is_approved;
  end if;
  return new;
end;
$$;
revoke all on function private.guard_review_fields() from public;

-- "trg_" passe avant "trigger_mark_review_verified" (ordre alphabetique) : is_verified reste calcule par l'existant.
drop trigger if exists trg_guard_review_fields on public.reviews;
create trigger trg_guard_review_fields
  before insert or update on public.reviews
  for each row execute function private.guard_review_fields();

-- 18 policies en double -> 4 policies equivalentes
drop policy if exists "Admins manage all reviews" on public.reviews;
drop policy if exists "Admins can delete reviews" on public.reviews;
drop policy if exists "Users can delete own reviews" on public.reviews;
drop policy if exists "Admins can delete any review" on public.reviews;
drop policy if exists "Users delete own reviews" on public.reviews;
drop policy if exists "Authenticated users can create reviews" on public.reviews;
drop policy if exists "Users can post reviews" on public.reviews;
drop policy if exists "Approved reviews are viewable by everyone" on public.reviews;
drop policy if exists "Anyone can read approved reviews" on public.reviews;
drop policy if exists "Admins see all reviews" on public.reviews;
drop policy if exists "Users see their own reviews" on public.reviews;
drop policy if exists "Anyone can view approved reviews" on public.reviews;
drop policy if exists "Users see own reviews" on public.reviews;
drop policy if exists "Staff see all reviews" on public.reviews;
drop policy if exists "Users update own pending reviews" on public.reviews;
drop policy if exists "Admins can update any review" on public.reviews;
drop policy if exists "Users can update own reviews" on public.reviews;
drop policy if exists "Admins and moderators can update any review" on public.reviews;

create policy reviews_select on public.reviews for select to anon, authenticated
  using (is_approved or user_id = (select auth.uid()) or (select private.is_staff()));
create policy reviews_insert on public.reviews for insert to authenticated
  with check (user_id = (select auth.uid()) or (select private.is_admin()));
create policy reviews_update on public.reviews for update to authenticated
  using (user_id = (select auth.uid()) or (select private.is_staff()))
  with check (user_id = (select auth.uid()) or (select private.is_staff()));
create policy reviews_delete on public.reviews for delete to authenticated
  using (user_id = (select auth.uid()) or (select private.is_admin()));
