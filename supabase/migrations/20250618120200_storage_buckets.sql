-- Supabase Storage buckets + RLS for user-owned media paths

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('avatars', 'avatars', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('covers', 'covers', true, 8388608, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('videos', 'videos', false, 209715200, ARRAY['video/mp4', 'video/quicktime', 'video/webm']),
  ('attachments', 'attachments', false, 26214400, ARRAY['image/jpeg', 'image/png', 'image/webp', 'application/pdf'])
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Path convention: {userId}/{filename}

CREATE POLICY "avatars_public_read" ON storage.objects
  FOR SELECT TO public
  USING (bucket_id = 'avatars');

CREATE POLICY "avatars_auth_upload" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'avatars'
    AND (storage.foldername(name))[1] = public.current_app_user_id()
  );

CREATE POLICY "avatars_auth_update" ON storage.objects
  FOR UPDATE TO authenticated
  USING (
    bucket_id = 'avatars'
    AND (storage.foldername(name))[1] = public.current_app_user_id()
  );

CREATE POLICY "avatars_auth_delete" ON storage.objects
  FOR DELETE TO authenticated
  USING (
    bucket_id = 'avatars'
    AND (storage.foldername(name))[1] = public.current_app_user_id()
  );

CREATE POLICY "covers_public_read" ON storage.objects
  FOR SELECT TO public
  USING (bucket_id = 'covers');

CREATE POLICY "covers_auth_upload" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'covers'
    AND (storage.foldername(name))[1] = public.current_app_user_id()
  );

CREATE POLICY "covers_auth_delete" ON storage.objects
  FOR DELETE TO authenticated
  USING (
    bucket_id = 'covers'
    AND (storage.foldername(name))[1] = public.current_app_user_id()
  );

CREATE POLICY "videos_auth_read" ON storage.objects
  FOR SELECT TO authenticated
  USING (
    bucket_id = 'videos'
    AND (storage.foldername(name))[1] = public.current_app_user_id()
  );

CREATE POLICY "videos_auth_upload" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'videos'
    AND (storage.foldername(name))[1] = public.current_app_user_id()
  );

CREATE POLICY "videos_auth_delete" ON storage.objects
  FOR DELETE TO authenticated
  USING (
    bucket_id = 'videos'
    AND (storage.foldername(name))[1] = public.current_app_user_id()
  );

CREATE POLICY "attachments_auth_all" ON storage.objects
  FOR ALL TO authenticated
  USING (
    bucket_id = 'attachments'
    AND (storage.foldername(name))[1] = public.current_app_user_id()
  )
  WITH CHECK (
    bucket_id = 'attachments'
    AND (storage.foldername(name))[1] = public.current_app_user_id()
  );
