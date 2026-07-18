#!/usr/bin/env node
/**
 * validate:qa — Entrega 09 gate
 * Ensures A8, certification, e2e entrypoints, and security-gates stay green.
 */
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

function fail(m) {
  console.error(`✗ ${m}`);
  process.exitCode = 1;
}
function ok(m) {
  console.log(`✓ ${m}`);
}

const requiredFiles = [
  'docs/architecture/A8_qa_release.md',
  'docs/architecture/ENTREGA_09.md',
  'docs/qa/certification-status.json',
  'e2e/run.mjs',
  'e2e/static-security.mjs',
  'e2e/live-api.mjs',
];

for (const f of requiredFiles) {
  if (existsSync(resolve(ROOT, f))) ok(`exists ${f}`);
  else fail(`missing ${f}`);
}

const a8 = readFileSync(resolve(ROOT, 'docs/architecture/A8_qa_release.md'), 'utf8');
const a8Sections = [
  '## 1. Matriz de módulos',
  '## 2. Casos P0',
  '## 3. Criterios de bloqueo',
  '## 4. Smoke',
  '## 5. Security QA',
  '## 6. Performance',
  '## 7. Accesibilidad',
  '## 8. Release',
  '## 9. Beta',
  '## 10. Certificación',
];
for (const s of a8Sections) {
  if (a8.includes(s)) ok(`A8 section ${s}`);
  else fail(`A8 missing section ${s}`);
}

if (!a8.includes('Apple HIG') || !a8.includes('WCAG')) {
  fail('A8 must cite visual benchmarks (Apple HIG / WCAG)');
} else ok('A8 visual benchmarks cited');

const cert = JSON.parse(
  readFileSync(resolve(ROOT, 'docs/qa/certification-status.json'), 'utf8'),
);
if (!['certified', 'partial', 'blocked'].includes(cert.status)) {
  fail(`invalid certification status ${cert.status}`);
} else ok(`certification.status=${cert.status}`);

if (cert.status === 'certified' && cert.blockingIssues?.some((b) => b.severity === 'high')) {
  fail('cannot be certified while high blockingIssues remain');
}

if (cert.betaPublic?.allowed === true && cert.blockingIssues?.some((b) => b.id === 'BR-01')) {
  fail('betaPublic cannot be allowed while BR-01 open');
} else ok('betaPublic policy consistent with BR-01');

// Nested gates
const gates = [
  ['validate:security-gates', 'scripts/validate-security-gates.mjs'],
  ['e2e static', 'e2e/static-security.mjs'],
];
for (const [label, script] of gates) {
  const r = spawnSync(process.execPath, [resolve(ROOT, script)], {
    cwd: ROOT,
    encoding: 'utf8',
    env: process.env,
  });
  if (r.status === 0) ok(`${label} green`);
  else {
    process.stdout.write(r.stdout || '');
    process.stderr.write(r.stderr || '');
    fail(`${label} failed`);
  }
}

if (process.exitCode) {
  console.error('\nvalidate:qa FAILED');
  process.exit(1);
}
console.log('\nvalidate:qa OK');
