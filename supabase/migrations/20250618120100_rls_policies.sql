-- Row Level Security for direct Supabase client access (defense in depth).
-- Service role / Prisma connection bypasses RLS; anon/authenticated roles are restricted.

-- Helper: resolve app User.id from Supabase auth uid
CREATE OR REPLACE FUNCTION public.current_app_user_id()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT id FROM "User" WHERE "authId" = auth.uid()::text LIMIT 1;
$$;

-- ── User ────────────────────────────────────────────────────
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "user_select_own" ON "User"
  FOR SELECT TO authenticated
  USING ("authId" = auth.uid()::text);

CREATE POLICY "user_update_own" ON "User"
  FOR UPDATE TO authenticated
  USING ("authId" = auth.uid()::text)
  WITH CHECK ("authId" = auth.uid()::text);

-- ── Profile ─────────────────────────────────────────────────
ALTER TABLE "Profile" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "profile_select_public" ON "Profile"
  FOR SELECT TO authenticated
  USING (
    visibility = 'PUBLIC'
    OR "userId" = public.current_app_user_id()
  );

CREATE POLICY "profile_select_anon_public" ON "Profile"
  FOR SELECT TO anon
  USING (visibility = 'PUBLIC');

CREATE POLICY "profile_update_own" ON "Profile"
  FOR UPDATE TO authenticated
  USING ("userId" = public.current_app_user_id())
  WITH CHECK ("userId" = public.current_app_user_id());

-- ── Post ────────────────────────────────────────────────────
ALTER TABLE "Post" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "post_select_public" ON "Post"
  FOR SELECT TO authenticated
  USING (visibility = 'PUBLIC' OR "authorId" = public.current_app_user_id());

CREATE POLICY "post_insert_own" ON "Post"
  FOR INSERT TO authenticated
  WITH CHECK ("authorId" = public.current_app_user_id());

CREATE POLICY "post_update_own" ON "Post"
  FOR UPDATE TO authenticated
  USING ("authorId" = public.current_app_user_id());

CREATE POLICY "post_delete_own" ON "Post"
  FOR DELETE TO authenticated
  USING ("authorId" = public.current_app_user_id());

-- ── PostLike ────────────────────────────────────────────────
ALTER TABLE "PostLike" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "like_select_all_auth" ON "PostLike"
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "like_insert_own" ON "PostLike"
  FOR INSERT TO authenticated
  WITH CHECK ("userId" = public.current_app_user_id());

CREATE POLICY "like_delete_own" ON "PostLike"
  FOR DELETE TO authenticated
  USING ("userId" = public.current_app_user_id());

-- ── PostComment ─────────────────────────────────────────────
ALTER TABLE "PostComment" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "comment_select_auth" ON "PostComment"
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "comment_insert_own" ON "PostComment"
  FOR INSERT TO authenticated
  WITH CHECK ("authorId" = public.current_app_user_id());

CREATE POLICY "comment_update_own" ON "PostComment"
  FOR UPDATE TO authenticated
  USING ("authorId" = public.current_app_user_id());

CREATE POLICY "comment_delete_own" ON "PostComment"
  FOR DELETE TO authenticated
  USING ("authorId" = public.current_app_user_id());

-- ── Match ───────────────────────────────────────────────────
ALTER TABLE "Match" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "match_select_participant" ON "Match"
  FOR SELECT TO authenticated
  USING (
    "userAId" = public.current_app_user_id()
    OR "userBId" = public.current_app_user_id()
  );

-- ── Message ─────────────────────────────────────────────────
ALTER TABLE "Message" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "message_select_participant" ON "Message"
  FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM "Conversation" c
      WHERE c.id = "conversationId"
        AND (
          c."userAId" = public.current_app_user_id()
          OR c."userBId" = public.current_app_user_id()
        )
    )
  );

CREATE POLICY "message_insert_participant" ON "Message"
  FOR INSERT TO authenticated
  WITH CHECK (
    "senderId" = public.current_app_user_id()
    AND EXISTS (
      SELECT 1 FROM "Conversation" c
      WHERE c.id = "conversationId"
        AND (
          c."userAId" = public.current_app_user_id()
          OR c."userBId" = public.current_app_user_id()
        )
    )
  );

-- ── Notification ────────────────────────────────────────────
ALTER TABLE "Notification" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "notification_select_own" ON "Notification"
  FOR SELECT TO authenticated
  USING ("userId" = public.current_app_user_id());

CREATE POLICY "notification_update_own" ON "Notification"
  FOR UPDATE TO authenticated
  USING ("userId" = public.current_app_user_id());

-- ── Follow ──────────────────────────────────────────────────
ALTER TABLE "Follow" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "follow_select_auth" ON "Follow"
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "follow_insert_own" ON "Follow"
  FOR INSERT TO authenticated
  WITH CHECK ("followerId" = public.current_app_user_id());

CREATE POLICY "follow_delete_own" ON "Follow"
  FOR DELETE TO authenticated
  USING ("followerId" = public.current_app_user_id());

-- ── Collection ──────────────────────────────────────────────
ALTER TABLE "Collection" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "collection_select" ON "Collection"
  FOR SELECT TO authenticated
  USING ("isPublic" = true OR "ownerId" = public.current_app_user_id());

CREATE POLICY "collection_manage_own" ON "Collection"
  FOR ALL TO authenticated
  USING ("ownerId" = public.current_app_user_id())
  WITH CHECK ("ownerId" = public.current_app_user_id());

-- ── PortfolioItem ───────────────────────────────────────────
ALTER TABLE "PortfolioItem" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "portfolio_select" ON "PortfolioItem"
  FOR SELECT TO authenticated
  USING (
    visibility = 'PUBLIC'
    OR EXISTS (
      SELECT 1 FROM "Profile" p
      WHERE p.id = "profileId" AND p."userId" = public.current_app_user_id()
    )
  );

CREATE POLICY "portfolio_manage_own" ON "PortfolioItem"
  FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM "Profile" p
      WHERE p.id = "profileId" AND p."userId" = public.current_app_user_id()
    )
  );
