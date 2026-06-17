/** Magnetic hover — Cursor.com-style pointer attraction */

export const MAGNETIC_SPRING = {
  type: 'spring' as const,
  stiffness: 350,
  damping: 22,
  mass: 0.8,
};

/** Maximum displacement toward cursor (px) */
export const MAGNETIC_MAX_OFFSET = {
  x: 10,
  y: 10,
} as const;

/** How much of cursor delta converts to movement (0–1) — lower = subtler */
export const MAGNETIC_FACTOR = 0.22;

/** Extra activation radius beyond element bounds (px) */
export const MAGNETIC_RANGE = 72;

/** Scale at full magnetic strength */
export const MAGNETIC_SCALE_MAX = 1.02;

/** Brightness at full strength — 1.04 = +4% */
export const MAGNETIC_BRIGHTNESS_MAX = 1.04;

export const MAGNETIC_SHADOW = {
  rest: '0 1px 2px rgba(30, 31, 37, 0.04), 0 2px 8px rgba(30, 31, 37, 0.05)',
  active:
    '0 4px 16px rgba(30, 31, 37, 0.12), 0 12px 36px rgba(123, 97, 255, 0.14)',
} as const;

export function clampMagnetic(value: number, max: number) {
  return Math.max(-max, Math.min(max, value));
}

export interface MagneticPoint {
  x: number;
  y: number;
  strength: number;
}

/** Compute magnetic offset from element center to cursor */
export function computeMagneticOffset(
  rect: DOMRect,
  clientX: number,
  clientY: number,
  options?: {
    maxX?: number;
    maxY?: number;
    factor?: number;
    range?: number;
  },
): MagneticPoint {
  const maxX = options?.maxX ?? MAGNETIC_MAX_OFFSET.x;
  const maxY = options?.maxY ?? MAGNETIC_MAX_OFFSET.y;
  const factor = options?.factor ?? MAGNETIC_FACTOR;
  const range = options?.range ?? MAGNETIC_RANGE;

  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const dx = clientX - centerX;
  const dy = clientY - centerY;
  const distance = Math.hypot(dx, dy);
  const maxReach = Math.max(rect.width, rect.height) / 2 + range;

  if (distance > maxReach) {
    return { x: 0, y: 0, strength: 0 };
  }

  const strength = 1 - distance / maxReach;
  const x = clampMagnetic(dx * factor * strength, maxX);
  const y = clampMagnetic(dy * factor * strength, maxY);

  return { x, y, strength };
}
