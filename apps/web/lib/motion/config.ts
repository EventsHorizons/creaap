/**
 * Creaap Motion System — Cursor-grade physics & timing
 * Single source of truth for Framer Motion, Motion One, CSS & Tailwind
 */

/** seconds */
export const MOTION_DURATION = 0.28;

/** milliseconds — for CSS / Tailwind */
export const MOTION_DURATION_MS = 280;

/** cubic-bezier(0.22, 1, 0.36, 1) — premium ease-out */
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_EASE_CSS = 'cubic-bezier(0.22, 1, 0.36, 1)';

/** Spring physics — organic, not bouncy */
export const MOTION_SPRING = {
  type: 'spring' as const,
  stiffness: 400,
  damping: 25,
  mass: 0.8,
};

/** Tween fallback for opacity / cross-fades */
export const MOTION_TWEEN = {
  type: 'tween' as const,
  duration: MOTION_DURATION,
  ease: MOTION_EASE,
};

/** Combined: spring for transform, tween for opacity */
export const MOTION_TRANSITION = {
  default: MOTION_SPRING,
  opacity: MOTION_TWEEN,
  layout: MOTION_SPRING,
};

/** Micro-interaction deltas */
export const MOTION_LIFT = {
  hoverY: -2,
  hoverScale: 1.02,
  pressScale: 0.98,
  cardEnterY: 8,
  modalEnterY: 6,
  tooltipEnterY: 4,
  pageEnterY: 6,
  navSlideX: 4,
  floatAmplitude: 3,
} as const;

/** Glow intensities (box-shadow alpha progression) */
export const MOTION_GLOW = {
  rest: 'var(--motion-glow-rest)',
  hover: 'var(--motion-glow-hover)',
  active: 'var(--motion-glow-active)',
} as const;
