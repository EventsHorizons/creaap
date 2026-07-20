import { primitive } from './color.primitive';

/**
 * Welcome fluid mesh — brand marketing surface (auth welcome only).
 * Orb gradients are expressive; content colors use Studio Silence primitives.
 */
export const welcomeMeshPalette = {
  base: '#0C0A0F',
  wine: '#5C1A33',
  wineGlow: '#922848',
  purple: '#6D28FF',
  purpleGlow: '#9B59FF',
  violet: '#4C1D95',
  blurIntensity: 95,
  scrimStrong: 'rgba(12, 10, 15, 0.82)',
  scrimMid: 'rgba(12, 10, 15, 0.48)',
  scrimSoft: 'rgba(12, 10, 15, 0.12)',
  scrimTop: 'rgba(12, 10, 15, 0.65)',
  scrimBottom: 'rgba(12, 10, 15, 0.88)',
  veil: 'rgba(10, 10, 10, 0.35)',
} as const;

/** Legible content on the dark mesh background */
export const welcomeMeshContentColors = {
  primary: primitive.chalk[100],
  secondary: '#B8BCC8',
  muted: primitive.ink[400],
  tertiary: primitive.ink[600],
  elevated: 'rgba(22, 20, 28, 0.72)',
  border: 'rgba(255, 255, 255, 0.1)',
} as const;

export const welcomeMeshOrbAlpha = {
  inner: 'CC',
  mid: '88',
} as const;

export const welcomeMeshMotion = {
  driftA: 24_000,
  driftB: 19_000,
  driftC: 28_000,
  driftD: 14_000,
} as const;
