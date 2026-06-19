-- Supabase integration: authId column + indexes for Supabase Auth linkage
-- Run after Prisma migrations when using Supabase Postgres.

ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "authId" TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS "User_authId_key" ON "User"("authId") WHERE "authId" IS NOT NULL;
CREATE INDEX IF NOT EXISTS "User_authId_idx" ON "User"("authId");

COMMENT ON COLUMN "User"."authId" IS 'Supabase auth.users.id (UUID)';
