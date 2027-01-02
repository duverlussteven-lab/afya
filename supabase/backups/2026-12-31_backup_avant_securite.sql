-- Sauvegarde AFYA avant securisation (31/12/2026): policies, fonctions, triggers, droits, buckets.
-- Ne contient aucune donnee. Rejouer tout ou partie dans l'editeur SQL pour revenir en arriere.

DROP POLICY IF EXISTS "Profiles are viewable by everyone" ON public.profiles;
CREATE POLICY "Profiles are viewable by everyone" ON public.profiles AS PERMISSIVE FOR SELECT TO public USING (true);
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile" ON public.profiles AS PERMISSIVE FOR UPDATE TO public USING ((auth.uid() = id));
DROP POLICY IF EXISTS "Activities are viewable by everyone" ON public.activities;
CREATE POLICY "Activities are viewable by everyone" ON public.activities AS PERMISSIVE FOR SELECT TO public USING (true);
DROP POLICY IF EXISTS "Only admins can insert activities" ON public.activities;
CREATE POLICY "Only admins can insert activities" ON public.activities AS PERMISSIVE FOR INSERT TO public WITH CHECK ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
DROP POLICY IF EXISTS "Only admins can update activities" ON public.activities;
CREATE POLICY "Only admins can update activities" ON public.activities AS PERMISSIVE FOR UPDATE TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
DROP POLICY IF EXISTS "Only admins can delete activities" ON public.activities;
CREATE POLICY "Only admins can delete activities" ON public.activities AS PERMISSIVE FOR DELETE TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
DROP POLICY IF EXISTS "Restaurants are viewable by everyone" ON public.restaurants;
CREATE POLICY "Restaurants are viewable by everyone" ON public.restaurants AS PERMISSIVE FOR SELECT TO public USING (true);
DROP POLICY IF EXISTS "Only admins can insert restaurants" ON public.restaurants;
CREATE POLICY "Only admins can insert restaurants" ON public.restaurants AS PERMISSIVE FOR INSERT TO public WITH CHECK ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
DROP POLICY IF EXISTS "Users read own hotels" ON public.hotels;
CREATE POLICY "Users read own hotels" ON public.hotels AS PERMISSIVE FOR SELECT TO public USING ((user_id = auth.uid()));
DROP POLICY IF EXISTS "Only admins can update restaurants" ON public.restaurants;
CREATE POLICY "Only admins can update restaurants" ON public.restaurants AS PERMISSIVE FOR UPDATE TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
DROP POLICY IF EXISTS "Only admins can delete restaurants" ON public.restaurants;
CREATE POLICY "Only admins can delete restaurants" ON public.restaurants AS PERMISSIVE FOR DELETE TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
DROP POLICY IF EXISTS "Approved reviews are viewable by everyone" ON public.reviews;
CREATE POLICY "Approved reviews are viewable by everyone" ON public.reviews AS PERMISSIVE FOR SELECT TO public USING ((is_approved = true));
DROP POLICY IF EXISTS "Users see their own reviews" ON public.reviews;
CREATE POLICY "Users see their own reviews" ON public.reviews AS PERMISSIVE FOR SELECT TO public USING ((auth.uid() = user_id));
DROP POLICY IF EXISTS "Admins see all reviews" ON public.reviews;
CREATE POLICY "Admins see all reviews" ON public.reviews AS PERMISSIVE FOR SELECT TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
DROP POLICY IF EXISTS "Users can post reviews" ON public.reviews;
CREATE POLICY "Users can post reviews" ON public.reviews AS PERMISSIVE FOR INSERT TO public WITH CHECK ((auth.uid() = user_id));
DROP POLICY IF EXISTS "Admins can update any review" ON public.reviews;
CREATE POLICY "Admins can update any review" ON public.reviews AS PERMISSIVE FOR UPDATE TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
DROP POLICY IF EXISTS "Admins can delete reviews" ON public.reviews;
CREATE POLICY "Admins can delete reviews" ON public.reviews AS PERMISSIVE FOR DELETE TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))));
DROP POLICY IF EXISTS "Avatar images are publicly accessible" ON storage.objects;
CREATE POLICY "Avatar images are publicly accessible" ON storage.objects AS PERMISSIVE FOR SELECT TO public USING ((bucket_id = 'avatars'::text));
DROP POLICY IF EXISTS "Users can upload their own avatar" ON storage.objects;
CREATE POLICY "Users can upload their own avatar" ON storage.objects AS PERMISSIVE FOR INSERT TO public WITH CHECK (((bucket_id = 'avatars'::text) AND ((auth.uid())::text = (storage.foldername(name))[1])));
DROP POLICY IF EXISTS "Users can update their own avatar" ON storage.objects;
CREATE POLICY "Users can update their own avatar" ON storage.objects AS PERMISSIVE FOR UPDATE TO public USING (((bucket_id = 'avatars'::text) AND ((auth.uid())::text = (storage.foldername(name))[1])));
DROP POLICY IF EXISTS "Users can delete their own avatar" ON storage.objects;
CREATE POLICY "Users can delete their own avatar" ON storage.objects AS PERMISSIVE FOR DELETE TO public USING (((bucket_id = 'avatars'::text) AND ((auth.uid())::text = (storage.foldername(name))[1])));
DROP POLICY IF EXISTS "Place photos are publicly accessible" ON storage.objects;
CREATE POLICY "Place photos are publicly accessible" ON storage.objects AS PERMISSIVE FOR SELECT TO public USING ((bucket_id = 'places'::text));
DROP POLICY IF EXISTS "Users insert own hotels" ON public.hotels;
CREATE POLICY "Users insert own hotels" ON public.hotels AS PERMISSIVE FOR INSERT TO public WITH CHECK (((user_id = auth.uid()) OR (user_id IS NULL)));
DROP POLICY IF EXISTS "Admins can upload place photos" ON storage.objects;
CREATE POLICY "Admins can upload place photos" ON storage.objects AS PERMISSIVE FOR INSERT TO public WITH CHECK (((bucket_id = 'places'::text) AND (EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))));
DROP POLICY IF EXISTS "Admins can update place photos" ON storage.objects;
CREATE POLICY "Admins can update place photos" ON storage.objects AS PERMISSIVE FOR UPDATE TO public USING (((bucket_id = 'places'::text) AND (EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))));
DROP POLICY IF EXISTS "Admins can delete place photos" ON storage.objects;
CREATE POLICY "Admins can delete place photos" ON storage.objects AS PERMISSIVE FOR DELETE TO public USING (((bucket_id = 'places'::text) AND (EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text))))));
DROP POLICY IF EXISTS "Super admins can update any profile" ON public.profiles;
CREATE POLICY "Super admins can update any profile" ON public.profiles AS PERMISSIVE FOR UPDATE TO public USING ((EXISTS ( SELECT 1
   FROM profiles profiles_1
  WHERE ((profiles_1.id = auth.uid()) AND (profiles_1.role = 'super_admin'::text)))));
DROP POLICY IF EXISTS "Admins can update users and moderators" ON public.profiles;
CREATE POLICY "Admins can update users and moderators" ON public.profiles AS PERMISSIVE FOR UPDATE TO public USING (((EXISTS ( SELECT 1
   FROM profiles admin_profile
  WHERE ((admin_profile.id = auth.uid()) AND (admin_profile.role = 'admin'::text)))) AND (role = ANY (ARRAY['user'::text, 'moderator'::text]))));
DROP POLICY IF EXISTS "Super admins can delete any profile" ON public.profiles;
CREATE POLICY "Super admins can delete any profile" ON public.profiles AS PERMISSIVE FOR DELETE TO public USING ((EXISTS ( SELECT 1
   FROM profiles sa
  WHERE ((sa.id = auth.uid()) AND (sa.role = 'super_admin'::text)))));
DROP POLICY IF EXISTS "Admins can delete users and moderators" ON public.profiles;
CREATE POLICY "Admins can delete users and moderators" ON public.profiles AS PERMISSIVE FOR DELETE TO public USING (((EXISTS ( SELECT 1
   FROM profiles admin_profile
  WHERE ((admin_profile.id = auth.uid()) AND (admin_profile.role = 'admin'::text)))) AND (role = ANY (ARRAY['user'::text, 'moderator'::text]))));
DROP POLICY IF EXISTS "Anyone can read approved reviews" ON public.reviews;
CREATE POLICY "Anyone can read approved reviews" ON public.reviews AS PERMISSIVE FOR SELECT TO public USING (((is_approved = true) OR (auth.uid() IN ( SELECT profiles.id
   FROM profiles
  WHERE (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text, 'moderator'::text]))))));
DROP POLICY IF EXISTS "Users can update own reviews" ON public.reviews;
CREATE POLICY "Users can update own reviews" ON public.reviews AS PERMISSIVE FOR UPDATE TO public USING ((auth.uid() = user_id));
DROP POLICY IF EXISTS "Admins and moderators can update any review" ON public.reviews;
CREATE POLICY "Admins and moderators can update any review" ON public.reviews AS PERMISSIVE FOR UPDATE TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text, 'moderator'::text]))))));
DROP POLICY IF EXISTS "Admins can delete any review" ON public.reviews;
CREATE POLICY "Admins can delete any review" ON public.reviews AS PERMISSIVE FOR DELETE TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text]))))));
DROP POLICY IF EXISTS "Users can delete own reviews" ON public.reviews;
CREATE POLICY "Users can delete own reviews" ON public.reviews AS PERMISSIVE FOR DELETE TO public USING ((auth.uid() = user_id));
DROP POLICY IF EXISTS "Anyone can read replies" ON public.review_replies;
CREATE POLICY "Anyone can read replies" ON public.review_replies AS PERMISSIVE FOR SELECT TO public USING (true);
DROP POLICY IF EXISTS "Users can create replies" ON public.review_replies;
CREATE POLICY "Users can create replies" ON public.review_replies AS PERMISSIVE FOR INSERT TO public WITH CHECK (((auth.uid() = author_id) AND ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text, 'moderator'::text]))))) OR (EXISTS ( SELECT 1
   FROM reviews
  WHERE ((reviews.id = review_replies.review_id) AND (reviews.replies_closed_by_author = false) AND (reviews.replies_closed_by_staff = false)))))));
DROP POLICY IF EXISTS "Users can update own replies" ON public.review_replies;
CREATE POLICY "Users can update own replies" ON public.review_replies AS PERMISSIVE FOR UPDATE TO public USING ((auth.uid() = author_id));
DROP POLICY IF EXISTS "Users can delete own replies" ON public.review_replies;
CREATE POLICY "Users can delete own replies" ON public.review_replies AS PERMISSIVE FOR DELETE TO public USING ((auth.uid() = author_id));
DROP POLICY IF EXISTS "Users update own hotels" ON public.hotels;
CREATE POLICY "Users update own hotels" ON public.hotels AS PERMISSIVE FOR UPDATE TO public USING ((user_id = auth.uid())) WITH CHECK ((user_id = auth.uid()));
DROP POLICY IF EXISTS "Admins can delete any reply" ON public.review_replies;
CREATE POLICY "Admins can delete any reply" ON public.review_replies AS PERMISSIVE FOR DELETE TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text]))))));
DROP POLICY IF EXISTS "Staff can read all reports" ON public.review_reports;
CREATE POLICY "Staff can read all reports" ON public.review_reports AS PERMISSIVE FOR SELECT TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text, 'moderator'::text]))))));
DROP POLICY IF EXISTS "Staff can create reports" ON public.review_reports;
CREATE POLICY "Staff can create reports" ON public.review_reports AS PERMISSIVE FOR INSERT TO public WITH CHECK (((auth.uid() = reporter_id) AND (EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text, 'moderator'::text])))))));
DROP POLICY IF EXISTS "Admins can update reports" ON public.review_reports;
CREATE POLICY "Admins can update reports" ON public.review_reports AS PERMISSIVE FOR UPDATE TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text]))))));
DROP POLICY IF EXISTS "Users update own pending reviews" ON public.reviews;
CREATE POLICY "Users update own pending reviews" ON public.reviews AS PERMISSIVE FOR UPDATE TO public USING (((auth.uid() = user_id) AND (is_approved = false)));
DROP POLICY IF EXISTS "Admins can delete reports" ON public.review_reports;
CREATE POLICY "Admins can delete reports" ON public.review_reports AS PERMISSIVE FOR DELETE TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text]))))));
DROP POLICY IF EXISTS "Moderators see own suggestions" ON public.suggestions;
CREATE POLICY "Moderators see own suggestions" ON public.suggestions AS PERMISSIVE FOR SELECT TO public USING (((auth.uid() = suggested_by) OR (EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text])))))));
DROP POLICY IF EXISTS "Staff can create suggestions" ON public.suggestions;
CREATE POLICY "Staff can create suggestions" ON public.suggestions AS PERMISSIVE FOR INSERT TO public WITH CHECK (((auth.uid() = suggested_by) AND (EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text, 'moderator'::text])))))));
DROP POLICY IF EXISTS "Moderators can update own pending suggestions" ON public.suggestions;
CREATE POLICY "Moderators can update own pending suggestions" ON public.suggestions AS PERMISSIVE FOR UPDATE TO public USING ((((auth.uid() = suggested_by) AND (status = 'pending'::text)) OR (EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text])))))));
DROP POLICY IF EXISTS "Users delete own reviews" ON public.reviews;
CREATE POLICY "Users delete own reviews" ON public.reviews AS PERMISSIVE FOR DELETE TO public USING ((auth.uid() = user_id));
DROP POLICY IF EXISTS "Users delete own hotels" ON public.hotels;
CREATE POLICY "Users delete own hotels" ON public.hotels AS PERMISSIVE FOR DELETE TO public USING ((user_id = auth.uid()));
DROP POLICY IF EXISTS "Admins can delete suggestions" ON public.suggestions;
CREATE POLICY "Admins can delete suggestions" ON public.suggestions AS PERMISSIVE FOR DELETE TO public USING (((auth.uid() = suggested_by) OR (EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text])))))));
DROP POLICY IF EXISTS "Users see own notifications" ON public.notifications;
CREATE POLICY "Users see own notifications" ON public.notifications AS PERMISSIVE FOR SELECT TO public USING ((auth.uid() = user_id));
DROP POLICY IF EXISTS "Users can mark own notifications as read" ON public.notifications;
CREATE POLICY "Users can mark own notifications as read" ON public.notifications AS PERMISSIVE FOR UPDATE TO public USING ((auth.uid() = user_id));
DROP POLICY IF EXISTS "Users can delete own notifications" ON public.notifications;
CREATE POLICY "Users can delete own notifications" ON public.notifications AS PERMISSIVE FOR DELETE TO public USING ((auth.uid() = user_id));
DROP POLICY IF EXISTS "System can create notifications" ON public.notifications;
CREATE POLICY "System can create notifications" ON public.notifications AS PERMISSIVE FOR INSERT TO public WITH CHECK (true);
DROP POLICY IF EXISTS "Admins can update any pending suggestion" ON public.suggestions;
CREATE POLICY "Admins can update any pending suggestion" ON public.suggestions AS PERMISSIVE FOR UPDATE TO public USING (((status = 'pending'::text) AND (EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text])))))));
DROP POLICY IF EXISTS "Super admins see all audit logs" ON public.audit_log;
CREATE POLICY "Super admins see all audit logs" ON public.audit_log AS PERMISSIVE FOR SELECT TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'super_admin'::text)))));
DROP POLICY IF EXISTS "Anyone can view avatars" ON storage.objects;
CREATE POLICY "Anyone can view avatars" ON storage.objects AS PERMISSIVE FOR SELECT TO public USING ((bucket_id = 'avatars'::text));
DROP POLICY IF EXISTS "Admins see own and moderator logs" ON public.audit_log;
CREATE POLICY "Admins see own and moderator logs" ON public.audit_log AS PERMISSIVE FOR SELECT TO public USING (((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'admin'::text)))) AND ((actor_id = auth.uid()) OR (actor_role = 'moderator'::text))));
DROP POLICY IF EXISTS "Authenticated users can create audit logs" ON public.audit_log;
CREATE POLICY "Authenticated users can create audit logs" ON public.audit_log AS PERMISSIVE FOR INSERT TO public WITH CHECK ((auth.uid() = actor_id));
DROP POLICY IF EXISTS "Super admins can purge audit logs" ON public.audit_log;
CREATE POLICY "Super admins can purge audit logs" ON public.audit_log AS PERMISSIVE FOR DELETE TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = 'super_admin'::text)))));
DROP POLICY IF EXISTS "Anyone can view approved reviews" ON public.reviews;
CREATE POLICY "Anyone can view approved reviews" ON public.reviews AS PERMISSIVE FOR SELECT TO public USING ((is_approved = true));
DROP POLICY IF EXISTS "Users see own reviews" ON public.reviews;
CREATE POLICY "Users see own reviews" ON public.reviews AS PERMISSIVE FOR SELECT TO public USING ((auth.uid() = user_id));
DROP POLICY IF EXISTS "Staff see all reviews" ON public.reviews;
CREATE POLICY "Staff see all reviews" ON public.reviews AS PERMISSIVE FOR SELECT TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['moderator'::text, 'admin'::text, 'super_admin'::text]))))));
DROP POLICY IF EXISTS "Authenticated users can create reviews" ON public.reviews;
CREATE POLICY "Authenticated users can create reviews" ON public.reviews AS PERMISSIVE FOR INSERT TO public WITH CHECK (((auth.uid() = user_id) AND (is_approved = false) AND (source = 'afya'::text)));
DROP POLICY IF EXISTS "Admins manage all reviews" ON public.reviews;
CREATE POLICY "Admins manage all reviews" ON public.reviews AS PERMISSIVE FOR ALL TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text]))))));
DROP POLICY IF EXISTS "Anyone can view restaurants" ON public.restaurants;
CREATE POLICY "Anyone can view restaurants" ON public.restaurants AS PERMISSIVE FOR SELECT TO public USING (true);
DROP POLICY IF EXISTS "Admins manage restaurants" ON public.restaurants;
CREATE POLICY "Admins manage restaurants" ON public.restaurants AS PERMISSIVE FOR ALL TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text]))))));
DROP POLICY IF EXISTS "Anyone can view activities" ON public.activities;
CREATE POLICY "Anyone can view activities" ON public.activities AS PERMISSIVE FOR SELECT TO public USING (true);
DROP POLICY IF EXISTS "Admins manage activities" ON public.activities;
CREATE POLICY "Admins manage activities" ON public.activities AS PERMISSIVE FOR ALL TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text]))))));
DROP POLICY IF EXISTS "Users manage own wishlist" ON public.user_wishlist;
CREATE POLICY "Users manage own wishlist" ON public.user_wishlist AS PERMISSIVE FOR ALL TO public USING ((user_id = auth.uid()));
DROP POLICY IF EXISTS "Users manage own programs" ON public.programs;
CREATE POLICY "Users manage own programs" ON public.programs AS PERMISSIVE FOR ALL TO public USING ((user_id = auth.uid()));
DROP POLICY IF EXISTS "Users manage own program items" ON public.program_items;
CREATE POLICY "Users manage own program items" ON public.program_items AS PERMISSIVE FOR ALL TO public USING ((EXISTS ( SELECT 1
   FROM programs
  WHERE ((programs.id = program_items.program_id) AND (programs.user_id = auth.uid())))));
DROP POLICY IF EXISTS "Users can upload own avatar" ON storage.objects;
CREATE POLICY "Users can upload own avatar" ON storage.objects AS PERMISSIVE FOR INSERT TO public WITH CHECK (((bucket_id = 'avatars'::text) AND ((storage.foldername(name))[1] = (auth.uid())::text)));
DROP POLICY IF EXISTS "Users can delete own avatar" ON storage.objects;
CREATE POLICY "Users can delete own avatar" ON storage.objects AS PERMISSIVE FOR DELETE TO public USING (((bucket_id = 'avatars'::text) AND ((storage.foldername(name))[1] = (auth.uid())::text)));
DROP POLICY IF EXISTS "Users can update own avatar" ON storage.objects;
CREATE POLICY "Users can update own avatar" ON storage.objects AS PERMISSIVE FOR UPDATE TO public USING (((bucket_id = 'avatars'::text) AND ((storage.foldername(name))[1] = (auth.uid())::text)));
DROP POLICY IF EXISTS "anyone can insert contact message" ON public.contact_messages;
CREATE POLICY "anyone can insert contact message" ON public.contact_messages AS PERMISSIVE FOR INSERT TO public WITH CHECK (true);
DROP POLICY IF EXISTS "admins can read contact messages" ON public.contact_messages;
CREATE POLICY "admins can read contact messages" ON public.contact_messages AS PERMISSIVE FOR SELECT TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text]))))));
DROP POLICY IF EXISTS "Anyone can read non-expired plans" ON public.shared_plans;
CREATE POLICY "Anyone can read non-expired plans" ON public.shared_plans AS PERMISSIVE FOR SELECT TO public USING (((expires_at IS NULL) OR (expires_at > now())));
DROP POLICY IF EXISTS "admins can update contact messages" ON public.contact_messages;
CREATE POLICY "admins can update contact messages" ON public.contact_messages AS PERMISSIVE FOR UPDATE TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text]))))));
DROP POLICY IF EXISTS "admins can delete contact messages" ON public.contact_messages;
CREATE POLICY "admins can delete contact messages" ON public.contact_messages AS PERMISSIVE FOR DELETE TO public USING ((EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.role = ANY (ARRAY['admin'::text, 'super_admin'::text]))))));
DROP POLICY IF EXISTS user_locations_select_own ON public.user_locations;
CREATE POLICY user_locations_select_own ON public.user_locations AS PERMISSIVE FOR SELECT TO public USING ((auth.uid() = user_id));
DROP POLICY IF EXISTS user_locations_insert_own ON public.user_locations;
CREATE POLICY user_locations_insert_own ON public.user_locations AS PERMISSIVE FOR INSERT TO public WITH CHECK ((auth.uid() = user_id));
DROP POLICY IF EXISTS user_locations_update_own ON public.user_locations;
CREATE POLICY user_locations_update_own ON public.user_locations AS PERMISSIVE FOR UPDATE TO public USING ((auth.uid() = user_id));
DROP POLICY IF EXISTS user_locations_delete_own ON public.user_locations;
CREATE POLICY user_locations_delete_own ON public.user_locations AS PERMISSIVE FOR DELETE TO public USING ((auth.uid() = user_id));
DROP POLICY IF EXISTS visited_select_own ON public.user_visited_places;
CREATE POLICY visited_select_own ON public.user_visited_places AS PERMISSIVE FOR SELECT TO public USING ((auth.uid() = user_id));
DROP POLICY IF EXISTS visited_insert_own ON public.user_visited_places;
CREATE POLICY visited_insert_own ON public.user_visited_places AS PERMISSIVE FOR INSERT TO public WITH CHECK ((auth.uid() = user_id));
DROP POLICY IF EXISTS visited_delete_own ON public.user_visited_places;
CREATE POLICY visited_delete_own ON public.user_visited_places AS PERMISSIVE FOR DELETE TO public USING ((auth.uid() = user_id));
DROP POLICY IF EXISTS public_read_restaurants ON public.restaurants;
CREATE POLICY public_read_restaurants ON public.restaurants AS PERMISSIVE FOR SELECT TO public USING (true);
DROP POLICY IF EXISTS public_read_activities ON public.activities;
CREATE POLICY public_read_activities ON public.activities AS PERMISSIVE FOR SELECT TO public USING (true);
DROP POLICY IF EXISTS "Authenticated users can create plans" ON public.shared_plans;
CREATE POLICY "Authenticated users can create plans" ON public.shared_plans AS PERMISSIVE FOR INSERT TO public WITH CHECK (((author_id = auth.uid()) OR (author_id IS NULL)));
DROP POLICY IF EXISTS "Authors can update their plans" ON public.shared_plans;
CREATE POLICY "Authors can update their plans" ON public.shared_plans AS PERMISSIVE FOR UPDATE TO public USING ((author_id = auth.uid())) WITH CHECK ((author_id = auth.uid()));
DROP POLICY IF EXISTS "Authors can delete their plans" ON public.shared_plans;
CREATE POLICY "Authors can delete their plans" ON public.shared_plans AS PERMISSIVE FOR DELETE TO public USING ((author_id = auth.uid()));
CREATE OR REPLACE FUNCTION public._user_locations_only_one_default()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
BEGIN
  IF NEW.is_default THEN
    UPDATE user_locations SET is_default = FALSE
    WHERE user_id = NEW.user_id AND id != NEW.id AND is_default = TRUE;
  END IF;
  RETURN NEW;
END;
$function$
;
CREATE OR REPLACE FUNCTION public.ensure_single_default_hotel()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
BEGIN
  IF NEW.is_default = true AND NEW.user_id IS NOT NULL THEN
    UPDATE hotels SET is_default = false
    WHERE user_id = NEW.user_id
      AND id <> NEW.id
      AND is_default = true;
  END IF;
  RETURN NEW;
END;
$function$
;
CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$function$
;
CREATE OR REPLACE FUNCTION public.increment_plan_view(plan_slug text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  UPDATE shared_plans
  SET view_count = view_count + 1
  WHERE slug = plan_slug
    AND (expires_at IS NULL OR expires_at > now());
END;
$function$
;
CREATE OR REPLACE FUNCTION public.mark_review_as_verified()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
BEGIN
  -- Si l'avis est lié à un resto/activité ET a une date de visite
  IF (NEW.related_restaurant_id IS NOT NULL OR NEW.related_activity_id IS NOT NULL) 
     AND NEW.visit_date IS NOT NULL THEN
    NEW.is_verified = TRUE;
  ELSE
    NEW.is_verified = FALSE;
  END IF;
  RETURN NEW;
END;
$function$
;
CREATE OR REPLACE FUNCTION public.notify_report_status_change()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$
DECLARE
  prefs JSONB;
  review_title TEXT;
BEGIN
  -- Skip si pas de changement de status
  IF NEW.status = OLD.status THEN
    RETURN NEW;
  END IF;
  
  -- Récupère les préférences du reporter
  SELECT notification_preferences INTO prefs FROM profiles WHERE id = NEW.reporter_id;
  
  -- Récupère le titre de l'avis
  SELECT title INTO review_title FROM reviews WHERE id = NEW.review_id;
  
  IF NEW.status = 'resolved' THEN
    IF COALESCE((prefs->>'report_resolved')::boolean, true) THEN
      INSERT INTO notifications (
        user_id, type, title, message,
        related_review_id, triggered_by
      ) VALUES (
        NEW.reporter_id,
        'report_resolved',
        '✅ Your report was resolved',
        'Your report on "' || COALESCE(review_title, 'a review') || '" has been resolved by admin.' ||
          COALESCE(' Note: ' || NEW.resolution_note, ''),
        NEW.review_id,
        NEW.resolved_by
      );
    END IF;
  ELSIF NEW.status = 'dismissed' THEN
    IF COALESCE((prefs->>'report_dismissed')::boolean, true) THEN
      INSERT INTO notifications (
        user_id, type, title, message,
        related_review_id, triggered_by
      ) VALUES (
        NEW.reporter_id,
        'report_dismissed',
        '❌ Your report was dismissed',
        'Your report on "' || COALESCE(review_title, 'a review') || '" has been dismissed by admin.' ||
          COALESCE(' Reason: ' || NEW.resolution_note, ''),
        NEW.review_id,
        NEW.resolved_by
      );
    END IF;
  END IF;
  
  RETURN NEW;
END;
$function$
;
CREATE OR REPLACE FUNCTION public.notify_review_reply()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$
DECLARE
  review_author_id UUID;
  replier_name TEXT;
  replier_role TEXT;
  prefs JSONB;
  notifs_muted_author BOOLEAN;
  notifs_muted_staff BOOLEAN;
BEGIN
  -- Récupère l'auteur de l'avis et les flags de mute
  SELECT user_id, notifications_muted_by_author, notifications_muted_by_staff 
  INTO review_author_id, notifs_muted_author, notifs_muted_staff
  FROM reviews WHERE id = NEW.review_id;
  
  -- Skip si l'auteur de la réponse est l'auteur de l'avis
  IF review_author_id = NEW.author_id THEN
    RETURN NEW;
  END IF;
  
  -- Skip si les notifs sont mute pour cet avis (par l'auteur OU par AFYA)
  IF notifs_muted_author = true OR notifs_muted_staff = true THEN
    RETURN NEW;
  END IF;
  
  -- Récupère les préférences GLOBALES du destinataire
  SELECT notification_preferences INTO prefs FROM profiles WHERE id = review_author_id;
  
  -- Skip si l'utilisateur a globalement désactivé ce type
  IF COALESCE((prefs->>'reply_to_review')::boolean, true) = false THEN
    RETURN NEW;
  END IF;
  
  -- Sinon, crée la notification
  SELECT first_name, role INTO replier_name, replier_role 
  FROM profiles WHERE id = NEW.author_id;
  
  INSERT INTO notifications (
    user_id, type, title, message, 
    related_review_id, related_reply_id, triggered_by
  ) VALUES (
    review_author_id,
    'reply_to_review',
    'New reply to your review',
    COALESCE(replier_name, 'Someone') || 
      CASE 
        WHEN replier_role IN ('admin', 'super_admin') THEN ' (AFYA staff)'
        WHEN replier_role = 'moderator' THEN ' (AFYA moderator)'
        ELSE ''
      END ||
      ' replied to your review',
    NEW.review_id, NEW.id, NEW.author_id
  );
  
  RETURN NEW;
END;
$function$
;
CREATE OR REPLACE FUNCTION public.notify_review_status_change()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$
DECLARE
  prefs JSONB;
BEGIN
  SELECT notification_preferences INTO prefs FROM profiles WHERE id = NEW.user_id;
  
  -- Approbation
  IF NEW.is_approved = true AND (OLD.is_approved IS NULL OR OLD.is_approved = false) THEN
    IF COALESCE((prefs->>'review_approved')::boolean, true) THEN
      INSERT INTO notifications (user_id, type, title, message, related_review_id)
      VALUES (
        NEW.user_id, 'review_approved',
        '✅ Your review is published',
        'Your review "' || COALESCE(NEW.title, 'untitled') || '" has been approved and is now live on AFYA.',
        NEW.id
      );
    END IF;
  END IF;
  
  -- Featured
  IF NEW.is_featured = true AND (OLD.is_featured IS NULL OR OLD.is_featured = false) THEN
    IF COALESCE((prefs->>'review_featured')::boolean, true) THEN
      INSERT INTO notifications (user_id, type, title, message, related_review_id)
      VALUES (
        NEW.user_id, 'review_featured',
        '⭐ Your review is featured!',
        'Congratulations! Your review "' || COALESCE(NEW.title, 'untitled') || '" has been featured by AFYA.',
        NEW.id
      );
    END IF;
  END IF;
  
  -- Fermeture des replies par AFYA
  IF NEW.replies_closed_by_staff = true AND (OLD.replies_closed_by_staff IS NULL OR OLD.replies_closed_by_staff = false) THEN
    IF COALESCE((prefs->>'replies_closed')::boolean, true) THEN
      INSERT INTO notifications (user_id, type, title, message, related_review_id)
      VALUES (
        NEW.user_id, 'replies_closed',
        '🔒 Replies closed on your review',
        'AFYA staff has closed replies on your review "' || COALESCE(NEW.title, 'untitled') || '". Contact us if you have questions.',
        NEW.id
      );
    END IF;
  END IF;
  
  -- Réouverture
  IF NEW.replies_closed_by_staff = false AND OLD.replies_closed_by_staff = true THEN
    IF COALESCE((prefs->>'replies_reopened')::boolean, true) THEN
      INSERT INTO notifications (user_id, type, title, message, related_review_id)
      VALUES (
        NEW.user_id, 'replies_reopened',
        '🔓 Replies reopened on your review',
        'AFYA staff has reopened replies on your review "' || COALESCE(NEW.title, 'untitled') || '".',
        NEW.id
      );
    END IF;
  END IF;
  
  RETURN NEW;
END;
$function$
;
CREATE OR REPLACE FUNCTION public.notify_suggestion_status_change()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$
DECLARE
  prefs JSONB;
BEGIN
  SELECT notification_preferences INTO prefs FROM profiles WHERE id = NEW.suggested_by;
  
  -- Approbation
  IF NEW.status = 'approved' AND OLD.status = 'pending' THEN
    IF COALESCE((prefs->>'suggestion_approved')::boolean, true) THEN
      INSERT INTO notifications (user_id, type, title, message, related_suggestion_id, triggered_by)
      VALUES (
        NEW.suggested_by, 'suggestion_approved',
        '✅ Your suggestion has been approved!',
        'Your suggestion "' || NEW.name || '" (' || NEW.type || ') has been approved and added to AFYA.',
        NEW.id, NEW.reviewed_by
      );
    END IF;
  END IF;
  
  -- Rejet
  IF NEW.status = 'rejected' AND OLD.status = 'pending' THEN
    IF COALESCE((prefs->>'suggestion_rejected')::boolean, true) THEN
      INSERT INTO notifications (user_id, type, title, message, related_suggestion_id, triggered_by)
      VALUES (
        NEW.suggested_by, 'suggestion_rejected',
        '❌ Your suggestion was not approved',
        'Your suggestion "' || NEW.name || '" was reviewed and not added. ' || 
          COALESCE('Reason: ' || NEW.review_note, 'Check the admin panel for details.'),
        NEW.id, NEW.reviewed_by
      );
    END IF;
  END IF;
  
  RETURN NEW;
END;
$function$
;
CREATE OR REPLACE FUNCTION public.recalculate_rating()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$
DECLARE
  target_restaurant_id UUID;
  target_activity_id UUID;
BEGIN
  -- Déterminer les IDs concernés
  IF TG_OP = 'DELETE' THEN
    target_restaurant_id := OLD.related_restaurant_id;
    target_activity_id := OLD.related_activity_id;
  ELSE
    target_restaurant_id := NEW.related_restaurant_id;
    target_activity_id := NEW.related_activity_id;
    -- Si UPDATE, on doit aussi recalculer pour l'ancien ID au cas où il aurait changé
    IF TG_OP = 'UPDATE' AND OLD.related_restaurant_id IS DISTINCT FROM NEW.related_restaurant_id THEN
      PERFORM recalculate_rating_for_restaurant(OLD.related_restaurant_id);
    END IF;
    IF TG_OP = 'UPDATE' AND OLD.related_activity_id IS DISTINCT FROM NEW.related_activity_id THEN
      PERFORM recalculate_rating_for_activity(OLD.related_activity_id);
    END IF;
  END IF;

  -- Recalcule pour le restaurant concerné
  IF target_restaurant_id IS NOT NULL THEN
    PERFORM recalculate_rating_for_restaurant(target_restaurant_id);
  END IF;

  -- Recalcule pour l'activité concernée
  IF target_activity_id IS NOT NULL THEN
    PERFORM recalculate_rating_for_activity(target_activity_id);
  END IF;

  RETURN COALESCE(NEW, OLD);
END;
$function$
;
CREATE OR REPLACE FUNCTION public.recalculate_rating_for_activity(act_id uuid)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$
DECLARE
  avg_rating NUMERIC;
  count_reviews INTEGER;
BEGIN
  SELECT 
    ROUND(AVG(stars)::numeric, 1),
    COUNT(*)
  INTO avg_rating, count_reviews
  FROM reviews
  WHERE related_activity_id = act_id
  AND is_approved = TRUE;

  UPDATE activities
  SET 
    rating = COALESCE(avg_rating, 0),
    reviews_count = COALESCE(count_reviews, 0)
  WHERE id = act_id;
END;
$function$
;
CREATE OR REPLACE FUNCTION public.recalculate_rating_for_restaurant(resto_id uuid)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$
DECLARE
  avg_rating NUMERIC;
  count_reviews INTEGER;
BEGIN
  SELECT 
    ROUND(AVG(stars)::numeric, 1),
    COUNT(*)
  INTO avg_rating, count_reviews
  FROM reviews
  WHERE related_restaurant_id = resto_id
  AND is_approved = TRUE;

  UPDATE restaurants
  SET 
    rating = COALESCE(avg_rating, 0),
    reviews_count = COALESCE(count_reviews, 0)
  WHERE id = resto_id;
END;
$function$
;
CREATE OR REPLACE FUNCTION public.rls_auto_enable()
 RETURNS event_trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog'
AS $function$
DECLARE
  cmd record;
BEGIN
  FOR cmd IN
    SELECT *
    FROM pg_event_trigger_ddl_commands()
    WHERE command_tag IN ('CREATE TABLE', 'CREATE TABLE AS', 'SELECT INTO')
      AND object_type IN ('table','partitioned table')
  LOOP
     IF cmd.schema_name IS NOT NULL AND cmd.schema_name IN ('public') AND cmd.schema_name NOT IN ('pg_catalog','information_schema') AND cmd.schema_name NOT LIKE 'pg_toast%' AND cmd.schema_name NOT LIKE 'pg_temp%' THEN
      BEGIN
        EXECUTE format('alter table if exists %s enable row level security', cmd.object_identity);
        RAISE LOG 'rls_auto_enable: enabled RLS on %', cmd.object_identity;
      EXCEPTION
        WHEN OTHERS THEN
          RAISE LOG 'rls_auto_enable: failed to enable RLS on %', cmd.object_identity;
      END;
     ELSE
        RAISE LOG 'rls_auto_enable: skip % (either system schema or not in enforced list: %.)', cmd.object_identity, cmd.schema_name;
     END IF;
  END LOOP;
END;
$function$
;
CREATE OR REPLACE FUNCTION public.track_suggestion_edit()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$
BEGIN
  -- Si l'éditeur est différent du créateur, on track l'édition
  IF auth.uid() IS NOT NULL AND auth.uid() != OLD.suggested_by THEN
    NEW.last_edited_by = auth.uid();
    NEW.last_edited_at = NOW();
  END IF;
  RETURN NEW;
END;
$function$
;
CREATE OR REPLACE FUNCTION public.update_hotels_updated_at()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$function$
;
CREATE OR REPLACE FUNCTION public.update_shared_plans_updated_at()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$function$
;
ALTER FUNCTION _user_locations_only_one_default() RESET ALL;
ALTER FUNCTION ensure_single_default_hotel() RESET ALL;
ALTER FUNCTION handle_new_user() RESET ALL;
ALTER FUNCTION mark_review_as_verified() RESET ALL;
ALTER FUNCTION notify_report_status_change() RESET ALL;
ALTER FUNCTION notify_review_reply() RESET ALL;
ALTER FUNCTION notify_review_status_change() RESET ALL;
ALTER FUNCTION notify_suggestion_status_change() RESET ALL;
ALTER FUNCTION recalculate_rating() RESET ALL;
ALTER FUNCTION recalculate_rating_for_activity(uuid) RESET ALL;
ALTER FUNCTION recalculate_rating_for_restaurant(uuid) RESET ALL;
ALTER FUNCTION track_suggestion_edit() RESET ALL;
ALTER FUNCTION update_hotels_updated_at() RESET ALL;
ALTER FUNCTION update_shared_plans_updated_at() RESET ALL;
GRANT EXECUTE ON FUNCTION _user_locations_only_one_default() TO PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION ensure_single_default_hotel() TO PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION handle_new_user() TO PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION increment_plan_view(text) TO PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION mark_review_as_verified() TO PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION notify_report_status_change() TO PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION notify_review_reply() TO PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION notify_review_status_change() TO PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION notify_suggestion_status_change() TO PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION recalculate_rating() TO PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION recalculate_rating_for_activity(uuid) TO PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION recalculate_rating_for_restaurant(uuid) TO PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION rls_auto_enable() TO PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION track_suggestion_edit() TO PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION update_hotels_updated_at() TO PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION update_shared_plans_updated_at() TO PUBLIC, anon, authenticated, service_role;
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users; CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION handle_new_user();
DROP TRIGGER IF EXISTS trigger_notify_review_reply ON review_replies; CREATE TRIGGER trigger_notify_review_reply AFTER INSERT ON public.review_replies FOR EACH ROW EXECUTE FUNCTION notify_review_reply();
DROP TRIGGER IF EXISTS trigger_notify_review_status ON reviews; CREATE TRIGGER trigger_notify_review_status AFTER UPDATE ON public.reviews FOR EACH ROW EXECUTE FUNCTION notify_review_status_change();
DROP TRIGGER IF EXISTS trigger_notify_suggestion_status ON suggestions; CREATE TRIGGER trigger_notify_suggestion_status AFTER UPDATE ON public.suggestions FOR EACH ROW EXECUTE FUNCTION notify_suggestion_status_change();
DROP TRIGGER IF EXISTS trigger_track_suggestion_edit ON suggestions; CREATE TRIGGER trigger_track_suggestion_edit BEFORE UPDATE ON public.suggestions FOR EACH ROW WHEN (((old.status = 'pending'::text) AND (new.status = 'pending'::text))) EXECUTE FUNCTION track_suggestion_edit();
DROP TRIGGER IF EXISTS trigger_notify_report_status ON review_reports; CREATE TRIGGER trigger_notify_report_status AFTER UPDATE ON public.review_reports FOR EACH ROW EXECUTE FUNCTION notify_report_status_change();
DROP TRIGGER IF EXISTS trigger_mark_review_verified ON reviews; CREATE TRIGGER trigger_mark_review_verified BEFORE INSERT OR UPDATE ON public.reviews FOR EACH ROW EXECUTE FUNCTION mark_review_as_verified();
DROP TRIGGER IF EXISTS trigger_recalculate_rating ON reviews; CREATE TRIGGER trigger_recalculate_rating AFTER INSERT OR DELETE OR UPDATE ON public.reviews FOR EACH ROW EXECUTE FUNCTION recalculate_rating();
DROP TRIGGER IF EXISTS _user_locations_default_tg ON user_locations; CREATE TRIGGER _user_locations_default_tg BEFORE INSERT OR UPDATE ON public.user_locations FOR EACH ROW EXECUTE FUNCTION _user_locations_only_one_default();
DROP TRIGGER IF EXISTS trg_single_default_hotel ON hotels; CREATE TRIGGER trg_single_default_hotel BEFORE INSERT OR UPDATE ON public.hotels FOR EACH ROW EXECUTE FUNCTION ensure_single_default_hotel();
DROP TRIGGER IF EXISTS trg_hotels_updated_at ON hotels; CREATE TRIGGER trg_hotels_updated_at BEFORE UPDATE ON public.hotels FOR EACH ROW EXECUTE FUNCTION update_hotels_updated_at();
DROP TRIGGER IF EXISTS trg_shared_plans_updated_at ON shared_plans; CREATE TRIGGER trg_shared_plans_updated_at BEFORE UPDATE ON public.shared_plans FOR EACH ROW EXECUTE FUNCTION update_shared_plans_updated_at();
GRANT ALL ON TABLE public.restaurants TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.reviews TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.review_replies TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.review_reports TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.suggestions TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.program_items TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.profiles TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.notifications TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.programs TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.audit_log TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.user_wishlist TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.activities TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.contact_messages TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.user_locations TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.shared_plans TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.user_visited_places TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.hotels TO anon, authenticated, service_role;
UPDATE storage.buckets SET public='t', file_size_limit=NULL, allowed_mime_types=NULL WHERE id='avatars';
UPDATE storage.buckets SET public='t', file_size_limit=5242880, allowed_mime_types='{image/jpeg,image/jpg,image/png,image/webp}' WHERE id='places';
