-- AlterTable: Supabase Auth linkage
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "authId" TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS "User_authId_key" ON "User"("authId");
