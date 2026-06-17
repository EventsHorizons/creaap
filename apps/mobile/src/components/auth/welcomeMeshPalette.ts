/**
 * Welcome fluid mesh tokens — single source for background + content contrast.
 * Edit here to retheme the welcome screen (no CSS required).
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
} as const;

/** Content colors for legibility on the dark mesh background. */
export const welcomeMeshContentColors = {
  primary: '#F6F2EC',
  secondary: '#B8BCC8',
  muted: '#8E93A3',
  tertiary: '#6E7382',
  elevated: 'rgba(22, 20, 28, 0.72)',
  border: 'rgba(255, 255, 255, 0.1)',
} as const;

/** Mesh orb gradient alpha suffixes (hex). */
export const welcomeMeshOrbAlpha = {
  inner: 'CC',
  mid: '88',
} as const;

/** Animation durations (ms) — Reanimated withRepeat cycles. */
export const welcomeMeshMotion = {
  driftA: 24_000,
  driftB: 19_000,
  driftC: 28_000,
  driftD: 14_000,
} as const;
