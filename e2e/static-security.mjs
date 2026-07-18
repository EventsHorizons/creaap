/**
 * Static security / contract gates — no API required.
 */
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

const results = { pass: [], fail: [], warn: [] };

function pass(name, detail = '') {
  results.pass.push({ name, detail });
  console.log(`✓ ${name}${detail ? ` — ${detail}` : ''}`);
}
function fail(name, detail = '') {
  results.fail.push({ name, detail });
  console.error(`✗ ${name}${detail ? ` — ${detail}` : ''}`);
}
function warn(name, detail = '') {
  results.warn.push({ name, detail });
  console.warn(`⚠ ${name}${detail ? ` — ${detail}` : ''}`);
}

function read(rel) {
  const p = resolve(ROOT, rel);
  if (!existsSync(p)) return null;
  return readFileSync(p, 'utf8');
}

function mustInclude(rel, needle, name) {
  const src = read(rel);
  if (!src) return fail(name, `missing file ${rel}`);
  if (src.includes(needle)) pass(name);
  else fail(name, `expected "${needle}" in ${rel}`);
}

function mustExist(rel, name) {
  if (existsSync(resolve(ROOT, rel))) pass(name);
  else fail(name, `missing ${rel}`);
}

// --- Artifacts ---
mustExist('docs/architecture/A8_qa_release.md', 'A8 QA artifact present');
mustExist('docs/architecture/THREAT_MODEL_V1.md', 'Threat model present');
mustExist('docs/roadmap/scelu-roadmap-v2.json', 'Roadmap v2 present');
mustExist('docs/qa/certification-status.json', 'Certification status present');

// --- Security posture in source ---
mustInclude(
  'apps/api/src/app.module.ts',
  'ThrottlerModule',
  'API ThrottlerModule registered',
);
mustInclude(
  'apps/api/src/main.ts',
  'ValidationPipe',
  'API ValidationPipe global',
);
mustInclude(
  'apps/api/src/main.ts',
  'whitelist: true',
  'ValidationPipe whitelist enabled',
);
mustInclude(
  'apps/api/src/cors.config.ts',
  'resolveCorsOrigin',
  'CORS resolver present',
);

const media = read('apps/api/src/modules/media/media.service.ts') || '';
if (media.includes('magic') || media.includes('file-type') || media.includes('signature') || media.includes('0x')) {
  pass('Media upload validation present');
} else if (media.includes('ALLOWED') || media.includes('allowlist') || media.includes('mime')) {
  pass('Media allowlist present');
} else {
  warn('Media validation heuristics weak', 'review media.service.ts');
}

const main = read('apps/api/src/main.ts') || '';
if (/helmet/i.test(main)) pass('Helmet mounted');
else warn('Helmet missing (BR-03)', 'accepted for PARTIAL certification');

const gateway = read('apps/api/src/modules/chat/chat.gateway.ts') || '';
const hasAppJwt = gateway.includes('jwt.verify') || gateway.includes('JwtService');
const hasSupabaseWs =
  /supabase/i.test(gateway) && (/iss/i.test(gateway) || /getUser/i.test(gateway));
if (hasAppJwt) pass('WS gateway verifies JWT');
else fail('WS gateway JWT verify missing');

if (hasSupabaseWs) {
  pass('WS Supabase auth path present');
} else {
  const msg = 'BR-01: WS app-JWT only — Supabase parity missing';
  if (process.env.E2E_STRICT_WS === '1') fail('WS Supabase parity', msg);
  else warn('WS Supabase parity', msg + ' (waiver for PARTIAL cert)');
}

const jwtStrategy = read('apps/api/src/modules/auth/jwt.strategy.ts') || '';
if (/supabase/i.test(jwtStrategy)) pass('HTTP JWT strategy supports Supabase');
else warn('HTTP JWT Supabase path not obvious in jwt.strategy.ts');

mustInclude(
  'apps/api/src/common/guards/admin.guard.ts',
  'AdminGuard',
  'AdminGuard present',
);

// Flags ASI off by default
const features = read('apps/mobile/src/config/features.ts') || '';
if (features.includes('discoverAsiBadge: false')) pass('ASI badge default off');
else fail('ASI badge must default false');

// Certification JSON schema
try {
  const cert = JSON.parse(read('docs/qa/certification-status.json'));
  if (!['certified', 'partial', 'blocked'].includes(cert.status)) {
    fail('certification.status invalid', String(cert.status));
  } else pass(`Certification status = ${cert.status}`);
  if (!Array.isArray(cert.blockingIssues)) fail('certification.blockingIssues required');
  else pass(`blockingIssues count = ${cert.blockingIssues.length}`);
  if (!cert.certifiedAt && cert.status === 'certified') fail('certifiedAt required when certified');
} catch (e) {
  fail('certification-status.json parse', e.message);
}

// Summary
console.log(`\nStatic: ${results.pass.length} pass, ${results.warn.length} warn, ${results.fail.length} fail`);
if (results.fail.length) process.exit(1);
