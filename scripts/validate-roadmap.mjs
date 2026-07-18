#!/usr/bin/env node
/**
 * validate-roadmap.mjs — Entrega 08 security + structure gate
 * Usage: node scripts/validate-roadmap.mjs
 *        pnpm validate:roadmap
 */

import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const ROADMAP_PATH = resolve(ROOT, 'docs/roadmap/scelu-roadmap-v2.json');

const REQUIRED_PHASE_FIELDS = [
  'id',
  'key',
  'name',
  'status',
  'objective',
  'dependsOn',
  'risks',
  'threats',
  'mitigations',
  'acceptance',
  'estimate',
  'priority',
  'owner',
  'uiReference',
  'securityUxReference',
  'securityGate',
];

const VALID_STATUS = new Set(['done', 'in_progress', 'next', 'planned']);
const VALID_PRIORITY = new Set(['P0', 'P1', 'P2']);
const VALID_ESTIMATE = new Set(['S', 'M', 'L', 'XL']);

function fail(msg) {
  console.error(`✗ ${msg}`);
  process.exitCode = 1;
}

function ok(msg) {
  console.log(`✓ ${msg}`);
}

function loadRoadmap() {
  if (!existsSync(ROADMAP_PATH)) {
    fail(`Missing roadmap: ${ROADMAP_PATH}`);
    return null;
  }
  try {
    return JSON.parse(readFileSync(ROADMAP_PATH, 'utf8'));
  } catch (e) {
    fail(`Invalid JSON: ${e.message}`);
    return null;
  }
}

function assertNoCycles(phases) {
  const byId = new Map(phases.map((p) => [p.id, p]));
  const visiting = new Set();
  const visited = new Set();

  function dfs(id, stack) {
    if (visiting.has(id)) {
      fail(`Dependency cycle: ${[...stack, id].join(' → ')}`);
      return;
    }
    if (visited.has(id)) return;
    visiting.add(id);
    const phase = byId.get(id);
    for (const dep of phase?.dependsOn ?? []) {
      dfs(dep, [...stack, id]);
    }
    visiting.delete(id);
    visited.add(id);
  }

  for (const p of phases) dfs(p.id, []);
}

function validateSecurityGates(phases) {
  const ids = new Set();
  for (const p of phases) {
    const g = p.securityGate;
    if (!g || typeof g !== 'object') {
      fail(`Phase ${p.id}: missing securityGate`);
      continue;
    }
    if (!g.id || !Array.isArray(g.criteria) || g.criteria.length === 0) {
      fail(`Phase ${p.id}: securityGate needs id + non-empty criteria`);
    }
    if (ids.has(g.id)) fail(`Duplicate securityGate id ${g.id}`);
    ids.add(g.id);
    if (g.required !== true && g.required !== false) {
      fail(`Phase ${p.id}: securityGate.required must be boolean`);
    }
  }
  if (ids.size === 17) ok('17 unique security gates (SG-*)');
}

function validate(doc) {
  if (!doc) return;

  if (doc.version !== '2.0') fail(`Expected version 2.0, got ${doc.version}`);
  else ok(`Roadmap version ${doc.version}`);

  const phases = doc.phases;
  if (!Array.isArray(phases) || phases.length !== 17) {
    fail(`Expected exactly 17 phases, got ${phases?.length}`);
    return;
  }
  ok('17 phases present');

  const ids = phases.map((p) => p.id).sort((a, b) => a - b);
  for (let i = 1; i <= 17; i++) {
    if (ids[i - 1] !== i) fail(`Missing or duplicate phase id ${i}`);
  }

  for (const p of phases) {
    for (const field of REQUIRED_PHASE_FIELDS) {
      if (p[field] === undefined || p[field] === null || p[field] === '') {
        fail(`Phase ${p.id} (${p.key}): missing ${field}`);
      }
    }
    if (!VALID_STATUS.has(p.status)) fail(`Phase ${p.id}: invalid status ${p.status}`);
    if (!VALID_PRIORITY.has(p.priority)) fail(`Phase ${p.id}: invalid priority ${p.priority}`);
    if (!VALID_ESTIMATE.has(p.estimate)) fail(`Phase ${p.id}: invalid estimate ${p.estimate}`);
    if (!Array.isArray(p.dependsOn)) fail(`Phase ${p.id}: dependsOn must be array`);
    for (const d of p.dependsOn) {
      if (d < 1 || d > 17 || d === p.id) fail(`Phase ${p.id}: bad dependsOn ${d}`);
    }
    if (!Array.isArray(p.threats) || p.threats.length === 0) {
      fail(`Phase ${p.id}: threats required`);
    }
    if (!Array.isArray(p.mitigations) || p.mitigations.length === 0) {
      fail(`Phase ${p.id}: mitigations required`);
    }
    if (!Array.isArray(p.acceptance) || p.acceptance.length === 0) {
      fail(`Phase ${p.id}: acceptance required`);
    }
  }
  ok('Phase fields, status, priority, estimate');

  assertNoCycles(phases);
  if (!process.exitCode) ok('No dependency cycles');

  validateSecurityGates(phases);

  const risks = doc.blockingRisks;
  if (!Array.isArray(risks) || risks.length < 4) {
    fail('Need ≥4 blockingRisks');
  } else {
    for (const r of risks) {
      if (!r.id || !r.severity || !r.mitigation) fail(`blockingRisk incomplete: ${r.id}`);
    }
    ok(`${risks.length} blocking risks`);
  }

  if (!Array.isArray(doc.recommendedOrder) || doc.recommendedOrder.length < 5) {
    fail('recommendedOrder too short');
  } else ok('recommendedOrder present');

  if (!Array.isArray(doc.backlogPrioritized) || doc.backlogPrioritized.length < 8) {
    fail('backlogPrioritized needs ≥8 items');
  } else ok(`backlog ${doc.backlogPrioritized.length} items`);

  const sc = doc.securityChecklists;
  if (!sc?.preBeta?.length || !sc?.preProd?.length) {
    fail('securityChecklists.preBeta and preProd required');
  } else ok('Security checklists present');

  if (!Array.isArray(doc.launchChecklist) || doc.launchChecklist.length < 5) {
    fail('launchChecklist incomplete');
  } else ok('Launch checklist present');

  const dod = doc.definitionOfDoneEntrega08;
  if (!Array.isArray(dod) || dod.length < 5) {
    fail('definitionOfDoneEntrega08 needs ≥5 criteria');
  } else ok('DoD Entrega 08 criteria present');

  // UI reference columns (prompt requirement)
  const missingUi = phases.filter((p) => !p.uiReference || !p.securityUxReference);
  if (missingUi.length) fail(`Missing UI/security UX refs: ${missingUi.map((p) => p.id).join(',')}`);
  else ok('UI + security UX references on all phases');

  // Milestone coverage
  if (!Array.isArray(doc.milestones) || doc.milestones.length < 3) {
    fail('milestones incomplete');
  } else ok(`${doc.milestones.length} milestones`);

  // Soft warnings (do not fail)
  const next = phases.filter((p) => p.status === 'next' || p.status === 'in_progress');
  console.log(`\n→ Active focus: ${next.map((p) => `${p.id}:${p.key}`).join(', ')}`);
  console.log(`→ Next recommended: [${doc.recommendedOrder.slice(0, 5).join(', ')}...]`);
}

const doc = loadRoadmap();
validate(doc);

if (process.exitCode) {
  console.error('\nvalidate:roadmap FAILED');
  process.exit(1);
}
console.log('\nvalidate:roadmap OK');
