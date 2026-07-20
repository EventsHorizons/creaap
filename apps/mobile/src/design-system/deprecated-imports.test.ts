import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const MOBILE_ROOT = process.cwd();
const SCAN_DIRS = [
  path.join(MOBILE_ROOT, 'src/features'),
  path.join(MOBILE_ROOT, 'src/core'),
  path.join(MOBILE_ROOT, 'src/shared'),
  path.join(MOBILE_ROOT, 'app'),
];

const FORBIDDEN = [
  { label: 'PremiumButton shim', pattern: /@design-system\/components\/PremiumButton|from '@\/components\/ui\/PremiumButton'/ },
  { label: 'ActiveGradientButton shim', pattern: /@design-system\/components\/ActiveGradientButton|from '@\/components\/ui\/ActiveGradientButton'/ },
  { label: 'deprecated Icon re-export', pattern: /@design-system\/components\/Icon['"]/ },
  { label: 'feature MatchReasonHint shim', pattern: /@features\/discover\/presentation\/components\/MatchReasonHint/ },
  { label: 'feature welcomeMeshPalette shim', pattern: /welcomeMeshPalette\.ts|from '@features\/authentication\/presentation\/components\/welcomeMeshPalette'/ },
  { label: 'deprecated entering-motion shim', pattern: /@shared\/hooks\/useEnteringAnimation|@\/hooks\/useEnteringAnimation/ },
  { label: 'deprecated font aliases', pattern: /fonts\.(medium|semiBold|regular|bold)\b/ },
  { label: 'legacy @/components import', pattern: /from '@\/components\// },
  { label: 'legacy @/theme import', pattern: /from '@\/theme/ },
  { label: 'legacy @/stores import', pattern: /from '@\/stores\// },
  { label: 'legacy @/hooks import', pattern: /from '@\/hooks\// },
  { label: 'legacy @/utils import', pattern: /from '@\/utils\// },
  { label: 'legacy @/services import', pattern: /from '@\/services\// },
  { label: 'legacy @/config import', pattern: /from '@\/config\// },
  { label: 'legacy @/navigation import', pattern: /from '@\/navigation\// },
  { label: 'legacy @/interactions import', pattern: /from '@\/interactions\// },
  { label: 'deprecated theme.motion import', pattern: /import[^;]*\bmotion\b[^;]*from '@design-system\/theme'/ },
];

const HEX_IN_FEATURES = /#[0-9a-fA-F]{3,8}\b/;
const HEX_ALLOWLIST: Set<string> = new Set([
  // Add paths here only for intentional design exceptions (prefer tokens).
]);

function collectSourceFiles(dir: string, out: string[] = []): string[] {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectSourceFiles(full, out);
    else if (/\.(tsx?|jsx?)$/.test(entry.name)) out.push(full);
  }
  return out;
}

describe('Phase 7 — zero deprecated imports in canonical tree', () => {
  it('canonical tree has no forbidden legacy or deprecated imports', () => {
    const files = SCAN_DIRS.flatMap((dir) => collectSourceFiles(dir));
    const violations: string[] = [];

    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      const rel = path.relative(MOBILE_ROOT, file).replace(/\\/g, '/');
      for (const rule of FORBIDDEN) {
        if (rule.pattern.test(content)) {
          violations.push(`${rel}: ${rule.label}`);
        }
      }
    }

    assert.equal(
      violations.length,
      0,
      `Deprecated imports found:\n${violations.join('\n')}`,
    );
  });
});

describe('Phase 9 — feature hex guard', () => {
  it('features/ has no raw hex colors (use semantic tokens)', () => {
    const featuresDir = path.join(MOBILE_ROOT, 'src/features');
    const files = collectSourceFiles(featuresDir);
    const violations: string[] = [];

    for (const file of files) {
      const rel = path.relative(MOBILE_ROOT, file).replace(/\\/g, '/');
      if (HEX_ALLOWLIST.has(rel)) continue;
      const content = fs.readFileSync(file, 'utf8');
      if (HEX_IN_FEATURES.test(content)) {
        violations.push(rel);
      }
    }

    assert.equal(
      violations.length,
      0,
      `Raw hex colors in features/:\n${violations.join('\n')}`,
    );
  });
});
