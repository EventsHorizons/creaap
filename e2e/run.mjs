/**
 * e2e/run.mjs — Platform smoke + security validation (Entrega 09)
 *
 * Always runs static gates (no server required).
 * Live API suite runs when /api/v1/health responds (E2E_API_BASE or http://127.0.0.1:3001).
 *
 * Exit 0: static pass + (live skipped | live pass)
 * Exit 1: static fail or live hard fail
 *
 * Env:
 *   E2E_API_BASE=http://127.0.0.1:3001
 *   E2E_REQUIRE_LIVE=1  → fail if API unreachable
 *   E2E_STRICT_WS=1     → fail if WS lacks Supabase path (BR-01)
 */

import { spawnSync } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

function run(label, script) {
  console.log(`\n══ ${label} ══`);
  const r = spawnSync(process.execPath, [script], {
    cwd: ROOT,
    encoding: 'utf8',
    env: process.env,
  });
  process.stdout.write(r.stdout || '');
  process.stderr.write(r.stderr || '');
  return r.status ?? 1;
}

let code = 0;
code = run('Static security & contracts', resolve(__dirname, 'static-security.mjs')) || code;

const live = run('Live API smoke (optional)', resolve(__dirname, 'live-api.mjs'));
if (live !== 0) code = live;

if (code !== 0) {
  console.error('\ne2e FAILED');
  process.exit(code);
}
console.log('\ne2e OK');
