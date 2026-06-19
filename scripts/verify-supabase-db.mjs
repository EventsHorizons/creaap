#!/usr/bin/env node
/**
 * Verifies Supabase + Prisma database setup without printing secrets.
 * Usage: node scripts/verify-supabase-db.mjs
 */
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const envPath = resolve(root, 'apps/api/.env');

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

function maskUrl(url) {
  if (!url) return '(not set)';
  return url.replace(/:([^:@/]+)@/, ':***@');
}

function isSupabaseUrl(url) {
  return /supabase\.com|pooler\.supabase/.test(url ?? '');
}

const checks = [];

if (!existsSync(envPath)) {
  console.error('Missing apps/api/.env');
  process.exit(1);
}

const env = parseEnv(readFileSync(envPath, 'utf8'));
const databaseUrl = env.DATABASE_URL;
const directUrl = env.DIRECT_URL;
const jwtSecret = env.SUPABASE_JWT_SECRET?.trim();
const supabaseUrl = env.SUPABASE_URL?.trim();

checks.push({
  name: 'DATABASE_URL points to Supabase',
  ok: isSupabaseUrl(databaseUrl),
  detail: maskUrl(databaseUrl),
});
checks.push({
  name: 'DIRECT_URL points to Supabase',
  ok: isSupabaseUrl(directUrl),
  detail: maskUrl(directUrl),
});
checks.push({
  name: 'SUPABASE_URL configured',
  ok: Boolean(supabaseUrl?.includes('iaoayvwohiwuajffsrfn')),
  detail: supabaseUrl ?? '(missing)',
});
checks.push({
  name: 'SUPABASE_JWT_SECRET configured',
  ok: Boolean(jwtSecret),
  detail: jwtSecret ? '(set)' : '(empty — auth sync disabled)',
});
checks.push({
  name: 'Mobile Supabase keys',
  ok: existsSync(resolve(root, 'apps/mobile/.env')),
  detail: existsSync(resolve(root, 'apps/mobile/.env')) ? 'apps/mobile/.env exists' : 'missing',
});

if (existsSync(resolve(root, 'apps/mobile/.env'))) {
  const mobile = parseEnv(readFileSync(resolve(root, 'apps/mobile/.env'), 'utf8'));
  checks.push({
    name: 'EXPO_PUBLIC_SUPABASE_URL',
    ok: Boolean(mobile.EXPO_PUBLIC_SUPABASE_URL?.includes('iaoayvwohiwuajffsrfn')),
    detail: mobile.EXPO_PUBLIC_SUPABASE_URL ? '(set)' : '(missing)',
  });
  checks.push({
    name: 'EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
    ok: Boolean(mobile.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.startsWith('sb_publishable_')),
    detail: mobile.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ? '(set)' : '(missing)',
  });
}

console.log('\n=== Creaap Supabase setup check ===\n');
for (const c of checks) {
  console.log(`${c.ok ? '✓' : '✗'} ${c.name}${c.detail ? ` — ${c.detail}` : ''}`);
}

const prismaMigrations = [
  '20250617000000_init',
  '20250617120000_perf_indexes',
  '20250618120000_supabase_auth_id',
];
const supabaseSql = [
  '20250618120000_supabase_auth_link.sql',
  '20250618120100_rls_policies.sql',
  '20250618120200_storage_buckets.sql',
  '20250618120300_realtime_publication.sql',
];

console.log('\n--- Expected Prisma migrations (3) ---');
prismaMigrations.forEach((m) => console.log(`  • ${m}`));

console.log('\n--- Expected Supabase SQL (run in SQL Editor after Prisma) ---');
supabaseSql.forEach((m) => console.log(`  • supabase/migrations/${m}`));

if (!isSupabaseUrl(databaseUrl)) {
  console.log('\n⚠ API still uses local Postgres. To use Supabase cloud:');
  console.log('  1. Set DATABASE_URL + DIRECT_URL in apps/api/.env (pooler URLs + password)');
  console.log('  2. cd apps/api && pnpm exec prisma migrate deploy');
  console.log('  3. Run supabase/migrations/*.sql in Supabase SQL Editor');
  console.log('  4. Set SUPABASE_JWT_SECRET in apps/api/.env');
  process.exit(1);
}

console.log('\n--- Prisma migrate status (Supabase) ---');
try {
  execSync('pnpm exec prisma migrate status', {
    cwd: resolve(root, 'apps/api'),
    stdio: 'inherit',
    env: { ...process.env, DATABASE_URL: databaseUrl, DIRECT_URL: directUrl },
  });
} catch {
  process.exit(1);
}

console.log('\n--- Supabase SQL objects (RLS / storage) ---');
try {
  const out = execSync('node scripts/check-supabase-objects.mjs', {
    cwd: root,
    encoding: 'utf8',
    env: { ...process.env, DATABASE_URL: directUrl || databaseUrl },
  });
  const row = JSON.parse(out.trim());
  checks.push({
    name: 'RLS enabled on User table',
    ok: row.user_rls === true,
    detail: row.user_rls ? 'enabled' : 'missing — run supabase/migrations/20250618120100_rls_policies.sql',
  });
  checks.push({
    name: 'Profile RLS policies',
    ok: Number(row.profile_policies) >= 1,
    detail: `${row.profile_policies ?? 0} policies`,
  });
  checks.push({
    name: 'Storage buckets provisioned',
    ok: Number(row.storage_buckets) >= 4,
    detail: `${row.storage_buckets ?? 0}/4 buckets`,
  });
  console.log('\n=== Extended checks ===\n');
  for (const c of checks.slice(-3)) {
    console.log(`${c.ok ? '✓' : '✗'} ${c.name}${c.detail ? ` — ${c.detail}` : ''}`);
  }
} catch (err) {
  console.log('⚠ Could not verify RLS/storage (run SQL migrations in Supabase SQL Editor)');
  console.log(`  ${err.message ?? err}`);
}

if (!jwtSecret) {
  console.log('\n⚠ Action required: set SUPABASE_JWT_SECRET in apps/api/.env to enable Supabase Auth end-to-end.');
}
