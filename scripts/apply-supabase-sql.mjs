import { execSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const apiDir = resolve(root, 'apps/api');
const envPath = resolve(apiDir, '.env');
const sqlDir = resolve(root, 'supabase/migrations');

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

if (!existsSync(envPath)) {
  console.error('Missing apps/api/.env');
  process.exit(1);
}

const env = parseEnv(readFileSync(envPath, 'utf8'));
const databaseUrl = env.DIRECT_URL || env.DATABASE_URL;

if (!databaseUrl) {
  console.error('Set DIRECT_URL or DATABASE_URL in apps/api/.env');
  process.exit(1);
}

const files = readdirSync(sqlDir)
  .filter((f) => f.endsWith('.sql'))
  .sort();

console.log('\n=== Applying Supabase SQL migrations ===\n');

for (const file of files) {
  const filePath = resolve(sqlDir, file);
  console.log(`→ ${file}`);
  try {
    execSync(`pnpm exec prisma db execute --file "${filePath}" --schema prisma/schema.prisma`, {
      cwd: apiDir,
      stdio: 'inherit',
      env: { ...process.env, DATABASE_URL: databaseUrl, DIRECT_URL: databaseUrl },
    });
    console.log(`  ✓ ${file}\n`);
  } catch {
    console.warn(`  ⚠ ${file} failed or partially applied (may already exist)\n`);
  }
}

console.log('Done. Run pnpm db:verify-supabase to check RLS/storage.\n');
