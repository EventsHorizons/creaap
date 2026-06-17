/**
 * Creaap Motion System — tokens + speed presets (React Native / Reanimated)
 */

export type AnimationSpeed = 'fast' | 'balanced' | 'calm';

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_SPRING = {
  damping: 25,
  stiffness: 400,
  mass: 0.8,
};

export const MOTION_LIFT = {
  hoverScale: 1.02,
  pressScale: 0.98,
  hoverY: -2,
  cardEnterY: 8,
  modalEnterY: 6,
  pageEnterY: 6,
  tooltipEnterY: 4,
  floatAmplitude: 3,
} as const;

export interface MotionSpeedPreset {
  id: AnimationSpeed;
  label: string;
  description: string;
  durationMs: number;
  enteringMs: number;
  spring: { damping: number; stiffness: number; mass: number };
  swipeSpring: { damping: number; stiffness: number };
}

export const MOTION_SPEED_PRESETS: MotionSpeedPreset[] = [
  {
    id: 'fast',
    label: 'Rápida',
    description: 'Transiciones ágiles y respuesta inmediata',
    durationMs: 160,
    enteringMs: 120,
    spring: { damping: 28, stiffness: 520, mass: 0.65 },
    swipeSpring: { damping: 26, stiffness: 340 },
  },
  {
    id: 'balanced',
    label: 'Equilibrada',
    description: 'Fluidez natural — recomendada para el día a día',
    durationMs: 280,
    enteringMs: 220,
    spring: MOTION_SPRING,
    swipeSpring: { damping: 22, stiffness: 280 },
  },
  {
    id: 'calm',
    label: 'Suave',
    description: 'Menos movimiento, ideal para concentración o accesibilidad',
    durationMs: 0,
    enteringMs: 0,
    spring: { damping: 40, stiffness: 260, mass: 1 },
    swipeSpring: { damping: 32, stiffness: 220 },
  },
];

/** @deprecated Use getMotionPreset(speed).durationMs */
export const MOTION_DURATION_MS = MOTION_SPEED_PRESETS[1].durationMs;

export function getMotionPreset(speed: AnimationSpeed): MotionSpeedPreset {
  return MOTION_SPEED_PRESETS.find((p) => p.id === speed) ?? MOTION_SPEED_PRESETS[1];
}

export function isReducedMotion(speed: AnimationSpeed, systemReduced = false): boolean {
  return systemReduced || speed === 'calm';
}

/** @deprecated Prefer motion legacy alias */
export const motion = {
  fast: 150,
  normal: 220,
  slow: 320,
  spring: MOTION_SPRING,
  duration: MOTION_DURATION_MS,
  ease: MOTION_EASE,
} as const;
