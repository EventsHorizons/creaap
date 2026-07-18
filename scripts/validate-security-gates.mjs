#!/usr/bin/env node
/**
 * validate-security-gates.mjs — subset gate: every phase has required SG + BR coverage
 * Usage: pnpm validate:security-gates
 */

import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

// Reuse structural validation first
const base = spawnSync(process.execPath, [resolve(ROOT, 'scripts/validate-roadmap.mjs')], {
  encoding: 'utf8',
  cwd: ROOT,
});
process.stdout.write(base.stdout || '');
process.stderr.write(base.stderr || '');
if (base.status !== 0) process.exit(base.status ?? 1);

const doc = JSON.parse(readFileSync(resolve(ROOT, 'docs/roadmap/scelu-roadmap-v2.json'), 'utf8'));

let failed = false;
function fail(m) {
  console.error(`✗ ${m}`);
  failed = true;
}

for (const p of doc.phases) {
  if (p.securityGate?.required !== true) {
    fail(`Phase ${p.id}: securityGate.required must be true (transversal security)`);
  }
  if (!/^SG-\d{2}$/.test(p.securityGate.id)) {
    fail(`Phase ${p.id}: securityGate.id must match SG-NN`);
  }
}

const highBlocks = (doc.blockingRisks || []).filter((r) => r.severity === 'high');
if (highBlocks.length < 2) fail('Need ≥2 high blockingRisks for security posture honesty');

const openHardening = doc.phases.find((p) => p.id === 7);
if (!openHardening || !['in_progress', 'next', 'planned'].includes(openHardening.status)) {
  // allow done only if BR-01 gone — for now expect in_progress
}
if (openHardening?.status === 'done') {
  const br01 = doc.blockingRisks.find((r) => r.id === 'BR-01');
  if (br01) fail('Phase 7 marked done but BR-01 (WS auth) still listed — resolve conflict');
}

if (failed) {
  console.error('\nvalidate:security-gates FAILED');
  process.exit(1);
}
console.log('✓ All security gates required=true with SG-NN ids');
console.log('✓ High blocking risks present');
console.log('\nvalidate:security-gates OK');
