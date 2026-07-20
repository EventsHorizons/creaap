/** Creaap Design System — editorial rhythm, zero elevation, accent on interaction */

export { colorTokens, brand, interactiveGradient, accentGradient, type ColorToken } from './tokens';
export {
  lightColors,
  darkColors,
  highContrastLightColors,
  highContrastDarkColors,
  lightTheme,
  darkTheme,
  createLightTheme,
  createDarkTheme,
  createHighContrastTheme,
  buildThemePalette,
  type ColorPalette,
  type SemanticTheme,
  type ThemeMode,
} from './palettes';
export { hairlineWidth } from './palettes';
export { ThemeProvider, useTheme } from './ThemeContext';
export { layout, type LayoutSpace, type LayoutRadius } from './layout';
export { DESIGN_TOKEN_MAP, A11Y } from './design-tokens';

import { layout } from './layout';
import type { ColorPalette } from './palettes';
import { lightColors } from './palettes';

/** @deprecated Use useTheme().colors */
export { lightColors as colors } from './palettes';

/** @deprecated Prefer layout.space — alias idéntico durante migración Phase 1 */
export const spacing = layout.space;

/**
 * @deprecated Prefer layout.radius
 * - sm/md → layout.radius.sm/md
 * - lg/xl/2xl → layout.radius.md
 * - full → layout.radius.pill
 */
export const radius = {
  sm: layout.radius.sm,
  md: layout.radius.md,
  lg: layout.radius.md,
  xl: layout.radius.md,
  '2xl': layout.radius.md,
  full: layout.radius.pill,
} as const;

export const fonts = {
  sansRegular: 'Outfit_400Regular',
  sansMedium: 'Outfit_500Medium',
  sansSemiBold: 'Outfit_600SemiBold',
  sansBold: 'Outfit_700Bold',
  mono: 'JetBrainsMono_400Regular',
  monoMedium: 'JetBrainsMono_500Medium',
  /** @deprecated Use sans* / mono* */
  regular: 'Outfit_400Regular',
  medium: 'Outfit_500Medium',
  semiBold: 'Outfit_600SemiBold',
  bold: 'Outfit_700Bold',
} as const;

export const typography = {
  display: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 36,
    lineHeight: 42,
    letterSpacing: -1.2,
  },
  h1: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 30,
    lineHeight: 36,
    letterSpacing: -0.9,
  },
  h2: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: -0.5,
  },
  h3: {
    fontFamily: fonts.sansMedium,
    fontSize: 17,
    lineHeight: 24,
    letterSpacing: -0.25,
  },
  h4: {
    fontFamily: fonts.sansMedium,
    fontSize: 15,
    lineHeight: 22,
    letterSpacing: -0.1,
  },
  /** Section titles — playlist / collection headers */
  section: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: -0.35,
  },
  /** Section titles between H1 and H2 */
  title: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: -0.6,
  },
  bodyLarge: {
    fontFamily: fonts.sansRegular,
    fontSize: 17,
    lineHeight: 26,
  },
  body: {
    fontFamily: fonts.sansRegular,
    fontSize: 15,
    lineHeight: 22,
  },
  bodySmall: {
    fontFamily: fonts.sansRegular,
    fontSize: 14,
    lineHeight: 20,
  },
  bodyMedium: {
    fontFamily: fonts.sansMedium,
    fontSize: 15,
    lineHeight: 22,
  },
  caption: {
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    lineHeight: 18,
  },
  metadata: {
    fontFamily: fonts.mono,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  mono: {
    fontFamily: fonts.mono,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  label: {
    fontFamily: fonts.monoMedium,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.6,
    textTransform: 'uppercase' as const,
  },
  button: {
    fontFamily: fonts.sansMedium,
    fontSize: 15,
    lineHeight: 20,
    letterSpacing: -0.1,
  },
} as const;

/** Zero shadows — hierarchy via hairline borders only */
export const shadow = {
  none: {},
  elevated: {},
  subtle: {},
  card: {},
} as const;

/** @deprecated Use `@design-system/theme/motion-system` (MOTION_DURATION, getMotionPreset). */
export { motion } from './motion-system';

export const icon = {
  sm: 16,
  md: 18,
  lg: 20,
  stroke: 1.5,
} as const;

export {
  buttonSizes,
  premiumButtonSizes,
  iconButtonSizes,
  fabSize,
  premiumFabSize,
  premiumHeroHeight,
  premiumHeroPaddingH,
  premiumIconButtonRadius,
  premiumMotion,
  actionButtonSize,
  type PremiumButtonSize,
  type IconButtonSize,
} from './buttons';

export function getGradients(colors: ColorPalette) {
  const g = colors.scheme.interactiveGradient;
  return {
    accent: g,
    active: colors.scheme.accentGradientPair,
    interactive: g,
  };
}

/** @deprecated Use getGradients(useTheme().colors) */
export const gradients = {
  accent: [lightColors.scheme.brandAccent, lightColors.scheme.brandAccent, lightColors.scheme.brandAccent] as const,
};
