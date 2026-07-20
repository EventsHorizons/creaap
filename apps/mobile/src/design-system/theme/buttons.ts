/** Creaap Premium Button System — Cursor-grade tokens (web + mobile) */

export const premiumButtonSizes = {
  sm: { height: 44, paddingH: 16, fontSize: 14, icon: 16, gap: 6, radius: 16 },
  md: { height: 48, paddingH: 24, fontSize: 15, icon: 18, gap: 8, radius: 16 },
  lg: { height: 56, paddingH: 28, fontSize: 16, icon: 20, gap: 8, radius: 16 },
} as const;

/** @deprecated Prefer premiumButtonSizes — legacy compact density */
export const buttonSizes = {
  sm: { height: 36, paddingH: 12, fontSize: 13, icon: 16, gap: 6 },
  md: { height: 44, paddingH: 16, fontSize: 15, icon: 18, gap: 8 },
  lg: { height: 48, paddingH: 20, fontSize: 15, icon: 20, gap: 8 },
} as const;

export const premiumIconButtonSize = 48;
export const premiumIconButtonRadius = 12;

export const iconButtonSizes = {
  sm: 32,
  md: 36,
  lg: 40,
  xl: 44,
  premium: premiumIconButtonSize,
} as const;

export const premiumFabSize = 56;
/** @deprecated Use premiumFabSize */
export const fabSize = 52;

export const premiumHeroHeight = 52;
export const premiumHeroPaddingH = 32;

export const actionButtonSize = 40;

export const premiumMotion = {
  duration: 280,
  ease: [0.22, 1, 0.36, 1] as const,
  hoverScale: 1.02,
  hoverLift: -2,
  pressScale: 0.98,
} as const;

export type PremiumButtonSize = keyof typeof premiumButtonSizes;
export type ButtonSize = keyof typeof buttonSizes;
export type IconButtonSize = keyof typeof iconButtonSizes;
