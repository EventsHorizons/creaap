-- Performance indexes for feed, discovery, matches, and social queries.

CREATE INDEX IF NOT EXISTS "Post_visibility_publishedAt_idx" ON "Post"("visibility", "publishedAt" DESC);
CREATE INDEX IF NOT EXISTS "Profile_visibility_updatedAt_idx" ON "Profile"("visibility", "updatedAt" DESC);
CREATE INDEX IF NOT EXISTS "ReputationScore_score_idx" ON "ReputationScore"("score" DESC);
CREATE INDEX IF NOT EXISTS "Match_userAId_status_matchedAt_idx" ON "Match"("userAId", "status", "matchedAt" DESC);
CREATE INDEX IF NOT EXISTS "Match_userBId_status_matchedAt_idx" ON "Match"("userBId", "status", "matchedAt" DESC);
CREATE INDEX IF NOT EXISTS "Swipe_actorId_targetType_createdAt_idx" ON "Swipe"("actorId", "targetType", "createdAt" DESC);
CREATE INDEX IF NOT EXISTS "Save_userId_createdAt_idx" ON "Save"("userId", "createdAt" DESC);
CREATE INDEX IF NOT EXISTS "Conversation_userAId_lastMessageAt_idx" ON "Conversation"("userAId", "lastMessageAt" DESC);
CREATE INDEX IF NOT EXISTS "Conversation_userBId_lastMessageAt_idx" ON "Conversation"("userBId", "lastMessageAt" DESC);
CREATE INDEX IF NOT EXISTS "Follow_followingId_createdAt_idx" ON "Follow"("followingId", "createdAt" DESC);
CREATE INDEX IF NOT EXISTS "Follow_followerId_createdAt_idx" ON "Follow"("followerId", "createdAt" DESC);
