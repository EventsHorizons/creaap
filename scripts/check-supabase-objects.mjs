#!/usr/bin/env node
/** Checks RLS + storage buckets via Prisma raw query. */
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(resolve(root, 'apps/api/package.json'));
const { PrismaClient } = require('@prisma/client');

function parseEnv(content) {
  const env = {};
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    env[key] = val;
  }
  return env;
}

const envPath = resolve(root, 'apps/api/.env');
if (!existsSync(envPath)) process.exit(1);
const env = parseEnv(readFileSync(envPath, 'utf8'));
process.env.DATABASE_URL = env.DIRECT_URL || env.DATABASE_URL;

const prisma = new PrismaClient();

async function main() {
  const [rlsRow] = await prisma.$queryRaw`
    SELECT relrowsecurity AS user_rls
    FROM pg_class c
    JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE c.relname = 'User' AND n.nspname = 'public'
  `;
  const [policyRow] = await prisma.$queryRaw`
    SELECT COUNT(*)::int AS profile_policies
    FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'Profile'
  `;
  const [bucketRow] = await prisma.$queryRaw`
    SELECT COUNT(*)::int AS storage_buckets
    FROM storage.buckets
    WHERE id IN ('avatars','covers','videos','attachments')
  `;

  console.log(
    JSON.stringify({
      user_rls: rlsRow?.user_rls === true,
      profile_policies: Number(policyRow?.profile_policies ?? 0),
      storage_buckets: Number(bucketRow?.storage_buckets ?? 0),
    }),
  );
}

main()
  .catch((e) => {
    console.error(JSON.stringify({ error: e.message }));
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
