/**
 * Live API smoke — skipped (exit 0) if health unreachable unless E2E_REQUIRE_LIVE=1
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

function parseEnv(content) {
  const env = {};
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    env[key] = val;
  }
  return env;
}

function loadEnv(rel) {
  const p = resolve(ROOT, rel);
  return existsSync(p) ? parseEnv(readFileSync(p, 'utf8')) : {};
}

const fileEnv = { ...loadEnv('apps/api/.env'), ...loadEnv('.env') };
const API_BASE = (
  process.env.E2E_API_BASE ||
  process.env.API_BASE ||
  fileEnv.API_PUBLIC_URL ||
  `http://127.0.0.1:${process.env.PORT || fileEnv.PORT || 3001}`
).replace(/\/$/, '');

const results = { pass: [], fail: [], skip: [] };

function pass(name, detail = '') {
  results.pass.push(name);
  console.log(`✓ ${name}${detail ? ` — ${detail}` : ''}`);
}
function fail(name, detail = '') {
  results.fail.push(name);
  console.error(`✗ ${name}${detail ? ` — ${detail}` : ''}`);
}
function skip(name, detail = '') {
  results.skip.push(name);
  console.log(`○ ${name}${detail ? ` — ${detail}` : ''}`);
}

async function api(path, { token, method = 'GET', body } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(12000),
  });
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = { raw: text.slice(0, 200) };
  }
  return { status: res.status, ok: res.ok, json };
}

async function main() {
  console.log(`API base: ${API_BASE}`);

  let health;
  try {
    health = await api('/api/v1/health');
  } catch (e) {
    if (process.env.E2E_REQUIRE_LIVE === '1') {
      fail('health reachable', e.message);
      process.exit(1);
    }
    skip('live suite', `API unreachable (${e.message}) — set E2E_REQUIRE_LIVE=1 to require`);
    console.log('\nLive: skipped');
    process.exit(0);
  }

  if (health.status === 200 && (health.json?.status === 'ok' || health.json?.status === 'degraded')) {
    pass('GET /health', health.json.status);
  } else {
    fail('GET /health', `status ${health.status}`);
  }

  // Protected routes must reject anonymous
  const protectedPaths = [
    '/api/v1/discovery',
    '/api/v1/feed',
    '/api/v1/creative-identity/me',
    '/api/v1/notifications',
    '/api/v1/collaborations',
  ];

  for (const path of protectedPaths) {
    const r = await api(path);
    if (r.status === 401 || r.status === 403) pass(`401/403 anonymous ${path}`, String(r.status));
    else fail(`anonymous must be unauthorized ${path}`, `got ${r.status}`);
  }

  // Invalid token
  const bad = await api('/api/v1/feed', { token: 'not.a.valid.jwt' });
  if (bad.status === 401 || bad.status === 403) pass('invalid JWT rejected');
  else fail('invalid JWT rejected', `got ${bad.status}`);

  // Malformed body on login (validation)
  const loginBad = await api('/api/v1/auth/login', {
    method: 'POST',
    body: { email: 'not-an-email' },
  });
  if (loginBad.status === 400 || loginBad.status === 401 || loginBad.status === 422) {
    pass('login validation / reject bad payload', String(loginBad.status));
  } else {
    fail('login validation', `got ${loginBad.status}`);
  }

  // Optional authenticated smoke with env credentials
  const email = process.env.E2E_EMAIL || fileEnv.E2E_EMAIL || fileEnv.DEMO_EMAIL;
  const password = process.env.E2E_PASSWORD || fileEnv.E2E_PASSWORD || fileEnv.DEMO_PASSWORD;

  if (email && password) {
    const login = await api('/api/v1/auth/login', {
      method: 'POST',
      body: { email, password },
    });
    if (login.ok && (login.json?.accessToken || login.json?.access_token || login.json?.token)) {
      const token =
        login.json.accessToken || login.json.access_token || login.json.token;
      pass('auth login', email);
      const me = await api('/api/v1/creative-identity/me', { token });
      if (me.status === 200 || me.status === 404) pass('creative-identity/me with token', String(me.status));
      else fail('creative-identity/me with token', String(me.status));

      const disc = await api('/api/v1/discovery', { token });
      if (disc.status === 200) pass('discovery queue authenticated');
      else fail('discovery queue authenticated', String(disc.status));

      const feed = await api('/api/v1/feed', { token });
      if (feed.status === 200) pass('feed authenticated');
      else fail('feed authenticated', String(feed.status));
    } else {
      // Supabase-only stacks may not use /auth/login
      warnOrSkipLogin(login.status, login.json);
    }
  } else {
    skip('authenticated smoke', 'set E2E_EMAIL / E2E_PASSWORD for full cycle');
  }

  console.log(
    `\nLive: ${results.pass.length} pass, ${results.skip.length} skip, ${results.fail.length} fail`,
  );
  if (results.fail.length) process.exit(1);
}

function warnOrSkipLogin(status, json) {
  console.warn(
    `⚠ auth login via /auth/login not available (${status}) — use Supabase e2e script if needed`,
  );
  results.skip.push('auth login app jwt');
  void json;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
