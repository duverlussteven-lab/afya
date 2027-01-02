-- ETAPE 4 : seules les fonctions internes (triggers SECURITY DEFINER) creent des notifications.
drop policy if exists "System can create notifications" on public.notifications;
revoke insert on public.notifications from anon, authenticated;
