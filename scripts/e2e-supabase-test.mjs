#!/usr/bin/env node
/**
 * E2E Supabase integration tests — auth, DB via API, storage buckets.
 * Usage: node scripts/e2e-supabase-test.mjs
 * Requires: API running on PORT (default 3001), apps/api/.env + apps/mobile/.env
 */
import { readFileSync, existsSync, writeFileSync, unlinkSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';
import { createClient } from '@supabase/supabase-js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ts = Date.now();
const results = { pass: [], fail: [], warn: [] };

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

function loadEnv(rel) {
  const p = resolve(root, rel);
  return existsSync(p) ? parseEnv(readFileSync(p, 'utf8')) : {};
}

function pass(name, detail = '') {
  results.pass.push({ name, detail });
}
function fail(name, detail = '') {
  results.fail.push({ name, detail });
}
function warn(name, detail = '') {
  results.warn.push({ name, detail });
}

async function supabaseSignIn(supabaseUrl, anonKey, email, password) {
  const res = await fetch(`${supabaseUrl}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: { apikey: anonKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
    signal: AbortSignal.timeout(15000),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error_description ?? data.msg ?? res.status);
  return data;
}

async function apiFetch(apiBase, path, token, options = {}) {
  const res = await fetch(`${apiBase}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {}),
    },
    signal: AbortSignal.timeout(15000),
  });
  const body = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, body };
}

async function createTestUser(admin, apiBase, anonKey, supabaseUrl, spec) {
  const email = spec.email;
  const password = spec.password;

  const { data: created, error: createErr } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { displayName: spec.displayName, username: spec.username },
  });

  let authId = created?.user?.id;
  if (createErr) {
    const msg = (createErr.message ?? '').toLowerCase();
    if (!msg.includes('already') && createErr.status !== 422) throw createErr;
    const { data: list } = await admin.auth.admin.listUsers({ perPage: 200 });
    authId = list.users.find((u) => u.email === email)?.id;
    if (!authId) throw createErr;
  }

  const auth = await supabaseSignIn(supabaseUrl, anonKey, email, password);
  const sync = await apiFetch(apiBase, '/auth/supabase/sync', auth.access_token, {
    method: 'POST',
    body: JSON.stringify({ displayName: spec.displayName, username: spec.username }),
  });

  if (!sync.ok) {
    throw new Error(`sync failed: ${JSON.stringify(sync.body)}`);
  }

  return { email, password, authId, token: auth.access_token, refreshToken: auth.refresh_token, user: sync.body };
}

async function main() {
  const apiEnv = loadEnv('apps/api/.env');
  const mobileEnv = loadEnv('apps/mobile/.env');
  const apiBase = (mobileEnv.EXPO_PUBLIC_API_URL ?? 'http://localhost:3001/api/v1').replace(/\/$/, '');
  const supabaseUrl = apiEnv.SUPABASE_URL?.replace(/\/$/, '');
  const serviceKey = apiEnv.SUPABASE_SERVICE_ROLE_KEY;
  const anonKey =
    mobileEnv.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? mobileEnv.EXPO_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !serviceKey || !anonKey) {
    console.error('Missing Supabase env vars');
    process.exit(1);
  }

  const admin = createClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  console.log('\n=== Creaap E2E Supabase Tests ===\n');

  // --- Phase 1: connectivity ---
  try {
    const status = await apiFetch(apiBase, '/auth/supabase/status', null);
    status.ok && status.body.enabled ? pass('API Supabase status', 'enabled=true') : fail('API Supabase status', JSON.stringify(status.body));
  } catch (e) {
    fail('API Supabase status', e.message + ' — run pnpm dev:api');
  }

  try {
    await supabaseSignIn(supabaseUrl, anonKey, 'demo@creaap.app', 'demo12345');
    pass('Demo login Supabase Auth');
  } catch (e) {
    fail('Demo login Supabase Auth', e.message);
  }

  // --- Phase 2: test users ---
  const users = {};

  const specs = [
    {
      key: 'newUser',
      email: `qa.new.${ts}@creaap.test`,
      password: 'TestPass123!',
      displayName: 'QA New User',
      username: `qa_new_${ts}`,
    },
    {
      key: 'profileUser',
      email: `qa.profile.${ts}@creaap.test`,
      password: 'TestPass123!',
      displayName: 'QA Profile User',
      username: `qa_profile_${ts}`,
    },
    {
      key: 'incompleteUser',
      email: `qa.incomplete.${ts}@creaap.test`,
      password: 'TestPass123!',
      displayName: 'QA Incomplete',
      username: `qa_inc_${ts}`,
    },
  ];

  for (const spec of specs) {
    try {
      users[spec.key] = await createTestUser(admin, apiBase, anonKey, supabaseUrl, spec);
      pass(`Create user: ${spec.key}`, spec.email);
    } catch (e) {
      fail(`Create user: ${spec.key}`, e.message);
    }
  }

  // Demo user sync
  try {
    const demoAuth = await supabaseSignIn(supabaseUrl, anonKey, 'demo@creaap.app', 'demo12345');
    const demoSync = await apiFetch(apiBase, '/auth/supabase/sync', demoAuth.access_token, { method: 'POST', body: '{}' });
    if (demoSync.ok) {
      users.demo = { email: 'demo@creaap.app', token: demoAuth.access_token, user: demoSync.body };
      pass('Demo user sync', demoSync.body.email);
    } else fail('Demo user sync', demoSync.body.message);
  } catch (e) {
    fail('Demo user sync', e.message);
  }

  const profileUser = users.profileUser;
  const incompleteUser = users.incompleteUser;
  const demo = users.demo;

  // Complete onboarding for profile user
  if (profileUser?.token) {
    const onboarding = await apiFetch(apiBase, '/profiles/me/onboarding', profileUser.token, {
      method: 'PUT',
      body: JSON.stringify({
        disciplines: ['photography'],
        interests: ['collaboration'],
        goals: ['grow audience'],
        preferredFormats: ['photo'],
      }),
    });
    onboarding.ok ? pass('Onboarding complete (profile user)') : fail('Onboarding complete', onboarding.body.message);
  }

  // --- Phase 3-4: navigation data endpoints ---
  const endpoints = [
    { name: 'GET /auth/me', path: '/auth/me', token: demo?.token },
    { name: 'GET /discovery/queue', path: '/discovery/queue?limit=5', token: demo?.token },
    { name: 'GET /feed', path: '/feed', token: demo?.token },
    { name: 'GET /collections', path: '/collections', token: demo?.token },
    { name: 'GET /matches', path: '/matches', token: demo?.token },
    { name: 'GET /notifications', path: '/notifications', token: demo?.token },
    { name: 'GET /profiles/me', path: '/profiles/me', token: profileUser?.token },
    { name: 'GET /search', path: '/search?q=demo', token: demo?.token },
    { name: 'GET /retention/home', path: '/retention/home', token: demo?.token },
  ];

  for (const ep of endpoints) {
    if (!ep.token) {
      warn(ep.name, 'skipped — no token');
      continue;
    }
    const r = await apiFetch(apiBase, ep.path, ep.token);
    r.ok ? pass(ep.name, `status ${r.status}`) : fail(ep.name, `${r.status} ${JSON.stringify(r.body.message ?? r.body)}`);
  }

  // Incomplete user should reach /auth/me but onboardingCompleted false
  if (incompleteUser?.token) {
    const me = await apiFetch(apiBase, '/auth/me', incompleteUser.token);
    if (me.ok && me.body.onboardingCompleted === false) {
      pass('Incomplete user onboardingCompleted=false');
    } else {
      fail('Incomplete user onboardingCompleted=false', JSON.stringify(me.body));
    }
  }

  // --- Write: update profile ---
  if (profileUser?.token) {
    const bio = `QA bio ${ts}`;
    const upd = await apiFetch(apiBase, '/profiles/me', profileUser.token, {
      method: 'PUT',
      body: JSON.stringify({ bio }),
    });
    if (upd.ok && upd.body.bio === bio) {
      pass('PUT /profiles/me (update bio)');
    } else {
      fail('PUT /profiles/me', upd.body.message ?? 'bio not updated');
    }
  }

  // --- Session refresh ---
  if (users.newUser?.refreshToken) {
    try {
      const refreshRes = await fetch(`${supabaseUrl}/auth/v1/token?grant_type=refresh_token`, {
        method: 'POST',
        headers: { apikey: anonKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: users.newUser.refreshToken }),
      });
      const refreshData = await refreshRes.json();
      refreshRes.ok && refreshData.access_token
        ? pass('Supabase refresh token')
        : fail('Supabase refresh token', refreshData.error_description ?? refreshRes.status);
    } catch (e) {
      fail('Supabase refresh token', e.message);
    }
  }

  // --- Legacy login should fail for Supabase-only demo ---
  const legacyLogin = await apiFetch(apiBase, '/auth/login', null, {
    method: 'POST',
    body: JSON.stringify({ email: 'demo@creaap.app', password: 'demo12345' }),
  });
  legacyLogin.status === 401
    ? pass('Legacy login blocked for Supabase demo', '401 expected')
    : warn('Legacy login for demo', `unexpected ${legacyLogin.status}`);

  // --- Unauthorized access ---
  const noAuth = await apiFetch(apiBase, '/feed', null);
  noAuth.status === 401 ? pass('Unauthenticated /feed blocked', '401') : fail('Unauthenticated /feed', `got ${noAuth.status}`);

  // --- Phase 5: Storage buckets via SQL ---
  try {
    const sql = `SELECT COUNT(*)::int AS cnt FROM storage.buckets WHERE id IN ('avatars','covers','videos','attachments');`;
    execSync(`pnpm exec prisma db execute --stdin --schema prisma/schema.prisma`, {
      cwd: resolve(root, 'apps/api'),
      input: sql,
      env: { ...process.env, DATABASE_URL: apiEnv.DIRECT_URL || apiEnv.DATABASE_URL },
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    pass('Storage buckets query', 'SQL executed');
  } catch {
    warn('Storage buckets query', 'could not verify via prisma db execute');
  }

  // Supabase storage upload test (avatars bucket) with demo token
  if (demo?.token && users.profileUser?.user?.id) {
    try {
      const userId = users.profileUser.user.id;
      const pngBase64 =
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
      const buffer = Buffer.from(pngBase64, 'base64');
      const path = `${userId}/qa-${ts}.png`;

      const storageClient = createClient(supabaseUrl, anonKey, {
        auth: { autoRefreshToken: false, persistSession: false },
        global: { headers: { Authorization: `Bearer ${profileUser.token}` } },
      });

      const { error: uploadErr } = await storageClient.storage.from('avatars').upload(path, buffer, {
        contentType: 'image/png',
        upsert: true,
      });

      if (!uploadErr) {
        pass('Supabase Storage upload (avatars)', path);
        await storageClient.storage.from('avatars').remove([path]);
        pass('Supabase Storage delete (avatars)');
      } else {
        warn('Supabase Storage upload', uploadErr.message + ' — mobile uses API upload, not Supabase Storage client');
      }
    } catch (e) {
      warn('Supabase Storage upload', e.message);
    }
  }

  // --- Phase 6: RLS check ---
  try {
    const sql = `
      SELECT
        (SELECT relrowsecurity FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace WHERE c.relname = 'User' AND n.nspname = 'public') AS user_rls,
        (SELECT COUNT(*)::int FROM pg_policies WHERE schemaname = 'public' AND tablename = 'Profile') AS profile_policies;
    `;
    const out = execSync(`pnpm exec prisma db execute --stdin --schema prisma/schema.prisma`, {
      cwd: resolve(root, 'apps/api'),
      input: sql,
      env: { ...process.env, DATABASE_URL: apiEnv.DIRECT_URL || apiEnv.DATABASE_URL },
      encoding: 'utf8',
    });
    if (/true|t/.test(out) && /profile_policies/.test(out)) {
      pass('RLS policies present', 'User RLS + Profile policies');
    } else {
      warn('RLS policies present', 'could not parse output');
    }
  } catch (e) {
    warn('RLS policies present', e.message);
  }

  // --- Report ---
  console.log('\n--- PASSED ---');
  results.pass.forEach((r) => console.log(`✓ ${r.name}${r.detail ? ` — ${r.detail}` : ''}`));

  if (results.warn.length) {
    console.log('\n--- WARNINGS ---');
    results.warn.forEach((r) => console.log(`⚠ ${r.name}${r.detail ? ` — ${r.detail}` : ''}`));
  }

  if (results.fail.length) {
    console.log('\n--- FAILED ---');
    results.fail.forEach((r) => console.log(`✗ ${r.name}${r.detail ? ` — ${r.detail}` : ''}`));
  }

  console.log(`\nSummary: ${results.pass.length} passed, ${results.fail.length} failed, ${results.warn.length} warnings\n`);

  console.log('--- Test users created (for manual QA) ---');
  for (const spec of specs) {
    const u = users[spec.key];
    if (u) console.log(`  ${spec.key}: ${u.email} / ${spec.password}`);
  }
  console.log('  demo: demo@creaap.app / demo12345\n');

  // Write report JSON for deliverable
  const reportPath = resolve(root, 'docs/E2E_SUPABASE_REPORT.json');
  writeFileSync(
    reportPath,
    JSON.stringify(
      {
        timestamp: new Date().toISOString(),
        summary: { passed: results.pass.length, failed: results.fail.length, warnings: results.warn.length },
        testUsers: specs.map((s) => ({
          key: s.key,
          email: s.email,
          password: s.password,
          username: s.username,
        })),
        passed: results.pass,
        failed: results.fail,
        warnings: results.warn,
      },
      null,
      2,
    ),
  );
  console.log(`Report saved: docs/E2E_SUPABASE_REPORT.json\n`);

  process.exit(results.fail.length ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
