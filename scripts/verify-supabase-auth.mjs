#!/usr/bin/env node
/**
 * End-to-end Supabase auth connectivity check (no secrets printed).
 * Usage: node scripts/verify-supabase-auth.mjs
 */
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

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

function loadEnv(relPath) {
  const path = resolve(root, relPath);
  if (!existsSync(path)) return {};
  return parseEnv(readFileSync(path, 'utf8'));
}

const apiEnv = loadEnv('apps/api/.env');
const mobileEnv = loadEnv('apps/mobile/.env');
const apiBase = mobileEnv.EXPO_PUBLIC_API_URL?.replace(/\/$/, '') ?? 'http://localhost:3001/api/v1';
const supabaseUrl = apiEnv.SUPABASE_URL?.replace(/\/$/, '');
const publishableKey = mobileEnv.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const serviceRoleKey = apiEnv.SUPABASE_SERVICE_ROLE_KEY;

const results = [];

function record(name, ok, detail) {
  results.push({ name, ok, detail });
}

async function main() {
  record(
    'Mobile Supabase client env',
    Boolean(mobileEnv.EXPO_PUBLIC_SUPABASE_URL && publishableKey),
    mobileEnv.EXPO_PUBLIC_SUPABASE_URL ? 'URL + key set' : 'missing vars',
  );

  record(
    'API Supabase env',
    Boolean(supabaseUrl && serviceRoleKey && apiEnv.SUPABASE_JWT_SECRET),
    supabaseUrl ? 'URL + service role + JWT secret set' : 'missing vars',
  );

  try {
    const statusRes = await fetch(`${apiBase}/auth/supabase/status`, { signal: AbortSignal.timeout(8000) });
    const status = await statusRes.json();
    record('API /auth/supabase/status', statusRes.ok && status.enabled === true, `enabled=${status.enabled}`);
  } catch (err) {
    record('API /auth/supabase/status', false, err.message ?? 'unreachable — start pnpm dev:api');
  }

  try {
    const prepRes = await fetch(`${apiBase}/auth/supabase/prepare-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'demo@creaap.app', password: 'demo12345' }),
      signal: AbortSignal.timeout(10000),
    });
    const prepData = await prepRes.json().catch(() => ({}));
    record(
      'API /auth/supabase/prepare-login',
      prepRes.ok && prepData.ok === true,
      prepRes.ok ? 'email confirmed via API' : prepData.message ?? prepRes.status,
    );
  } catch (err) {
    record('API /auth/supabase/prepare-login', false, err.message ?? 'failed');
  }

  let accessToken;
  try {
    const authRes = await fetch(`${supabaseUrl}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: {
        apikey: publishableKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email: 'demo@creaap.app', password: 'demo12345' }),
      signal: AbortSignal.timeout(15000),
    });
    const authData = await authRes.json();
    accessToken = authData.access_token;
    record(
      'Supabase Auth sign-in (demo)',
      authRes.ok && Boolean(accessToken),
      authRes.ok ? 'token received' : authData.error_description ?? authData.msg ?? authRes.status,
    );
  } catch (err) {
    record('Supabase Auth sign-in (demo)', false, err.message ?? 'failed');
  }

  let syncOk = false;
  if (accessToken) {
    try {
      const syncRes = await fetch(`${apiBase}/auth/supabase/sync`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: '{}',
        signal: AbortSignal.timeout(10000),
      });
      const syncData = await syncRes.json().catch(() => ({}));
      syncOk = syncRes.ok && syncData.email === 'demo@creaap.app';
      record(
        'API /auth/supabase/sync',
        syncOk,
        syncOk ? `linked as ${syncData.email}` : syncData.message ?? syncRes.status,
      );
    } catch (err) {
      record('API /auth/supabase/sync', false, err.message ?? 'failed');
    }

    try {
      const userRes = await fetch(`${supabaseUrl}/auth/v1/user`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          apikey: publishableKey,
        },
        signal: AbortSignal.timeout(10000),
      });
      const userData = await userRes.json();
      record(
        'Supabase session valid',
        userRes.ok && Boolean(userData.id),
        userRes.ok ? `auth user id present` : userData.msg ?? userRes.status,
      );
    } catch (err) {
      record('Supabase session valid', false, err.message ?? 'failed');
    }
  }

  record(
    'Prisma demo user linked (authId)',
    syncOk,
    syncOk ? 'linked via sync endpoint' : 'run pnpm db:sync-demo-supabase',
  );

  try {
    const loginRes = await fetch(`${apiBase}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'demo@creaap.app', password: 'demo12345' }),
      signal: AbortSignal.timeout(8000),
    });
    record(
      'Legacy /auth/login (expected fail for Supabase-only demo)',
      loginRes.status === 401,
      loginRes.status === 401 ? '401 as expected — app must use Supabase login' : `unexpected ${loginRes.status}`,
    );
  } catch (err) {
    record('Legacy /auth/login', false, err.message ?? 'failed');
  }

  console.log('\n=== Supabase auth connectivity ===\n');
  for (const r of results) {
    console.log(`${r.ok ? '✓' : '✗'} ${r.name}${r.detail ? ` — ${r.detail}` : ''}`);
  }

  const critical = results.filter(
    (r) =>
      !r.ok &&
      !r.name.includes('Legacy /auth/login'),
  );
  console.log(critical.length ? '\n⚠ Fix failing checks above before using Supabase login in the app.\n' : '\n✓ Supabase auth pipeline looks healthy.\n');
  process.exit(critical.length ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
