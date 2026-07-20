import { A11Y } from '@design-system/theme/design-tokens';

export type HitSlop = { top: number; bottom: number; left: number; right: number };

/** Expand touch target to minimum 44×44 pt when visual size is smaller */
export function hitSlopForSize(size: number, minTarget = A11Y.minTouchTarget): HitSlop | undefined {
  if (size >= minTarget) return undefined;
  const pad = (minTarget - size) / 2;
  return { top: pad, bottom: pad, left: pad, right: pad };
}

export function meetsMinTouchTarget(size: number, minTarget = A11Y.minTouchTarget): boolean {
  return size >= minTarget;
}

/** Audit map of component size tokens — returns sizes below minimum */
export function auditTouchTargetSizes(
  sizes: Record<string, number>,
  minTarget = A11Y.minTouchTarget,
): string[] {
  return Object.entries(sizes)
    .filter(([, size]) => size < minTarget)
    .map(([name, size]) => `${name}=${size}pt (< ${minTarget}pt)`);
}
