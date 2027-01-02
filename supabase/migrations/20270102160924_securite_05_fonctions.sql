-- ETAPE 5 : search_path fixe (les 14 fonctions de l'advisor ; handle_new_user a ete fixee dans la migration 02).
alter function public._user_locations_only_one_default() set search_path = public, pg_temp;
alter function public.ensure_single_default_hotel() set search_path = public, pg_temp;
alter function public.mark_review_as_verified() set search_path = public, pg_temp;
alter function public.notify_report_status_change() set search_path = public, pg_temp;
alter function public.notify_review_reply() set search_path = public, pg_temp;
alter function public.notify_review_status_change() set search_path = public, pg_temp;
alter function public.notify_suggestion_status_change() set search_path = public, pg_temp;
alter function public.recalculate_rating() set search_path = public, pg_temp;
alter function public.recalculate_rating_for_activity(uuid) set search_path = public, pg_temp;
alter function public.recalculate_rating_for_restaurant(uuid) set search_path = public, pg_temp;
alter function public.track_suggestion_edit() set search_path = public, pg_temp;
alter function public.update_hotels_updated_at() set search_path = public, pg_temp;
alter function public.update_shared_plans_updated_at() set search_path = public, pg_temp;

-- Plus d'appel direct possible des fonctions internes (les triggers continuent de fonctionner).
revoke execute on function
  public.handle_new_user(), public.notify_report_status_change(), public.notify_review_reply(),
  public.notify_review_status_change(), public.notify_suggestion_status_change(), public.recalculate_rating(),
  public.recalculate_rating_for_activity(uuid), public.recalculate_rating_for_restaurant(uuid),
  public.track_suggestion_edit(), public.rls_auto_enable()
from public, anon, authenticated;

-- Compteur de vues : seule fonction encore ouverte, utilisee par plan.html
revoke execute on function public.increment_plan_view(text) from public;
grant execute on function public.increment_plan_view(text) to anon, authenticated;
