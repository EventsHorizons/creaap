/**
 * Creaap Brand Tokens — Studio Silence (Scelu 3.0 Phase 1)
 * @see ./tokens/color.primitive.ts
 */
export {
  brand,
  primitive,
  interactiveGradient,
  accentGradient,
} from './tokens/color.primitive';

import { brand } from './tokens/color.primitive';

/** @deprecated legacy aliases — prefer brand.light / brand.dark */
export const colorTokens = {
  Destructive: '#E84865',
  ...brand.light,
  ...brand.dark,
  Canvas: brand.dark.background,
  Surface: brand.dark.surface,
  SurfaceRaised: brand.dark.surfaceSecondary,
} as const;

export type ColorToken = keyof typeof colorTokens;
