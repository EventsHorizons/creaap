#!/usr/bin/env node
/** validate:plus — Entrega 13 gate */
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

function fail(m) {
  console.error(`✗ ${m}`);
  process.exitCode = 1;
}
function ok(m) {
  console.log(`✓ ${m}`);
}

const required = [
  'docs/architecture/A9_differentiation.md',
  'docs/architecture/ENTREGA_13.md',
  'plus/scelu-plus-v2.json',
  'apps/api/src/modules/plus/plus.module.ts',
  'apps/mobile/src/config/plus.ts',
];

for (const f of required) {
  if (existsSync(resolve(ROOT, f))) ok(`exists ${f}`);
  else fail(`missing ${f}`);
}

const doc = JSON.parse(readFileSync(resolve(ROOT, 'plus/scelu-plus-v2.json'), 'utf8'));
if (doc.schemaVersion !== 2) fail('schemaVersion must be 2');
else ok('schemaVersion 2');

if (!doc.thesis?.oneLiner || !doc.thesis?.investorPitch) fail('thesis incomplete');
else ok('thesis present');

if (!Array.isArray(doc.plus) || doc.plus.length < 8) fail('need >= 8 PLUS');
else ok(`plus count ${doc.plus.length}`);

const flags = doc.brandFlags || [];
if (flags.length !== 3) fail('need exactly 3 brandFlags');
else ok(`brandFlags: ${flags.join(', ')}`);

for (const id of flags) {
  if (!doc.plus.some((p) => p.id === id)) fail(`brand flag ${id} missing in plus[]`);
}
ok('brand flags resolve');

if (doc.highestIpPotential !== 'fairCreditScore') {
  fail('highestIpPotential should be fairCreditScore per E13 recommendation');
} else ok('IP pick = fairCreditScore');

const a9 = readFileSync(resolve(ROOT, 'docs/architecture/A9_differentiation.md'), 'utf8');
for (const s of ['Tesis de diferenciación', 'Top 8 PLUS', 'Mapa competitivo', 'Priorización', 'Plan de validación']) {
  if (a9.includes(s)) ok(`A9 has ${s}`);
  else fail(`A9 missing ${s}`);
}

const competitiveKeys = Object.keys(doc.competitive || {});
if (competitiveKeys.length >= 8) ok(`competitive platforms ${competitiveKeys.length}`);
else fail(`competitive map needs >= 8 platforms (got ${competitiveKeys.length})`);

const a9Refs = ['TikTok', 'Instagram', 'LinkedIn', 'Vampr', 'SoundBetter', 'BandLab', 'SoundCloud', 'Spotify'];
for (const c of a9Refs) {
  if (a9.includes(c)) ok(`A9 mentions ${c}`);
  else fail(`A9 missing ${c}`);
}

if (process.exitCode) {
  console.error('\nvalidate:plus FAILED');
  process.exit(1);
}
console.log('\nvalidate:plus OK');
