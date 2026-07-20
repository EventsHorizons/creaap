/**
 * Phase 1 codemod: spacing.* → layout.space.*, radius.* → layout.radius.*
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

const SKIP = new Set(['node_modules', 'dist', '.expo']);

function walk(dir, files = []) {
  for (const name of fs.readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, files);
    else if (/\.(tsx?|jsx?)$/.test(name)) files.push(full);
  }
  return files;
}

function migrateContent(src) {
  let out = src;
  let changed = false;

  const spacingReplacements = [
    ['spacing.xs', 'layout.space.xs'],
    ['spacing.sm', 'layout.space.sm'],
    ['spacing.md', 'layout.space.md'],
    ['spacing.lg', 'layout.space.lg'],
    ['spacing.xl', 'layout.space.xl'],
    ['spacing.2xl', 'layout.space.2xl'],
    ['spacing.3xl', 'layout.space.3xl'],
    ['spacing.4xl', 'layout.space.4xl'],
  ];

  for (const [from, to] of spacingReplacements) {
    if (out.includes(from)) {
      out = out.split(from).join(to);
      changed = true;
    }
  }

  const radiusReplacements = [
    ['radius.card', 'layout.radius.card'],
    ['radius.media', 'layout.radius.media'],
    ['radius.full', 'layout.radius.pill'],
    ['radius.sm', 'layout.radius.sm'],
    ['radius.md', 'layout.radius.md'],
    ['radius.lg', 'layout.radius.md'],
    ['radius.xl', 'layout.radius.md'],
    ['radius.2xl', 'layout.radius.md'],
    ["radius['2xl']", 'layout.radius.md'],
    ["radius['3xl']", 'layout.radius.md'],
  ];

  for (const [from, to] of radiusReplacements) {
    if (out.includes(from)) {
      out = out.split(from).join(to);
      changed = true;
    }
  }

  const bracketSpacing = [
    ["spacing['2xl']", "layout.space['2xl']"],
    ["spacing['3xl']", "layout.space['3xl']"],
    ["spacing['4xl']", "layout.space['4xl']"],
  ];
  for (const [from, to] of bracketSpacing) {
    if (out.includes(from)) {
      out = out.split(from).join(to);
      changed = true;
    }
  }

  // Fix accidental double prefix from prior runs
  if (out.includes('layout.layout.')) {
    out = out.replace(/layout\.layout\./g, 'layout.');
    changed = true;
  }

  if (!changed) return { out: src, changed: false };

  // Fix imports from @design-system/theme
  out = out.replace(
    /import\s*\{([^}]+)\}\s*from\s*['"]@design-system\/theme['"]/g,
    (match, imports) => {
      let list = imports.split(',').map((s) => s.trim()).filter(Boolean);
      const hadSpacing = list.includes('spacing');
      const hadRadius = list.includes('radius');
      list = list.filter((i) => i !== 'spacing' && i !== 'radius');
      if ((hadSpacing || hadRadius) && !list.includes('layout')) {
        list.push('layout');
      }
      if (list.length === 0) return match;
      return `import { ${list.join(', ')} } from '@design-system/theme'`;
    },
  );

  return { out, changed: true };
}

const srcDir = path.join(root, 'src');
let updated = 0;

for (const file of walk(srcDir)) {
  const src = fs.readFileSync(file, 'utf8');
  const { out, changed } = migrateContent(src);
  if (changed && out !== src) {
    fs.writeFileSync(file, out);
    updated++;
  }
}

console.log(`Updated ${updated} files`);
