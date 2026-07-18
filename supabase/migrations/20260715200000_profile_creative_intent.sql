-- Entrega 05: CreativeDNA / Intent persistence
ALTER TABLE "Profile" ADD COLUMN IF NOT EXISTS "creativeIntent" JSONB;
COMMENT ON COLUMN "Profile"."creativeIntent" IS 'CreativeDNA / CreativeIntentProfile JSON (Scelu 2.0)';
