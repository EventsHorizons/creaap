import { StyleSheet } from 'react-native';
import { brand, interactiveGradient } from './tokens';

/** Semantic theme — sober at rest, expressive on interaction */
export interface SemanticTheme {
  background: string;
  cardSurface: string;
  surfaceSecondary: string;
  surfaceElevated: string;
  surfaceMuted: string;
  glassSurface: string;
  hairlineBorder: string;
  hairlineGlass: string;
  primaryText: string;
  secondaryText: string;
  monoMetadata: string;
  brandAccent: string;
  amethyst: string;
  violetBloom: string;
  coral: string;
  mint: string;
  rewardAmber: string;
  amber: string;
  accentGradient: readonly [string, string, string];
  accentGradientPair: readonly [string, string];
  interactiveGradient: readonly [string, string, string];
  destructive: string;
  onBrand: string;
  onAccent: string;
  overlay: string;
  skeletonBase: string;
  skeletonHighlight: string;
  chipSurface: string;
  chipBorder: string;
  blurIntensity: number;
}

export function createLightTheme(): SemanticTheme {
  const b = brand.light;
  const gradient = interactiveGradient.light;
  return {
    background: b.background,
    cardSurface: b.surface,
    surfaceSecondary: b.surfaceSecondary,
    surfaceElevated: b.surfaceElevated,
    surfaceMuted: b.surfaceMuted,
    glassSurface: b.surfaceMuted,
    hairlineBorder: b.border,
    hairlineGlass: b.borderSubtle,
    primaryText: b.textPrimary,
    secondaryText: b.textSecondary,
    monoMetadata: b.textSecondary,
    brandAccent: b.amethyst,
    amethyst: b.amethyst,
    violetBloom: b.violetBloom,
    coral: b.coral,
    mint: b.mint,
    rewardAmber: b.rewardAmber,
    amber: b.rewardAmber,
    accentGradient: gradient,
    accentGradientPair: [b.amethyst, b.coral],
    interactiveGradient: gradient,
    destructive: '#FF2A55',
    onBrand: '#FFFFFF',
    onAccent: '#FFFFFF',
    overlay: 'rgba(20, 21, 26, 0.52)',
    skeletonBase: b.surfaceSecondary,
    skeletonHighlight: b.surfaceMuted,
    chipSurface: b.surface,
    chipBorder: b.borderSubtle,
    blurIntensity: 0,
  };
}

export function createDarkTheme(): SemanticTheme {
  const b = brand.dark;
  const gradient = interactiveGradient.dark;
  return {
    background: b.background,
    cardSurface: b.surface,
    surfaceSecondary: b.surfaceSecondary,
    surfaceElevated: b.surfaceElevated,
    surfaceMuted: b.surfaceMuted,
    glassSurface: b.surfaceMuted,
    hairlineBorder: b.border,
    hairlineGlass: b.borderSubtle,
    primaryText: b.textPrimary,
    secondaryText: b.textSecondary,
    monoMetadata: b.textSecondary,
    brandAccent: b.amethyst,
    amethyst: b.amethyst,
    violetBloom: b.violetBloom,
    coral: b.coral,
    mint: b.mint,
    rewardAmber: b.rewardAmber,
    amber: b.rewardAmber,
    accentGradient: gradient,
    accentGradientPair: [b.amethyst, b.coral],
    interactiveGradient: gradient,
    destructive: '#FF2A55',
    onBrand: '#FFFFFF',
    onAccent: '#FFFFFF',
    overlay: 'rgba(10, 11, 15, 0.88)',
    skeletonBase: b.surfaceSecondary,
    skeletonHighlight: b.surfaceElevated,
    chipSurface: b.surface,
    chipBorder: b.borderSubtle,
    blurIntensity: 0,
  };
}

export interface ColorPalette {
  scheme: SemanticTheme;
  bg: {
    primary: string;
    secondary: string;
    elevated: string;
    muted: string;
    inverse: string;
    overlay: string;
  };
  text: {
    primary: string;
    secondary: string;
    muted: string;
    inverse: string;
    tertiary: string;
  };
  border: {
    subtle: string;
    default: string;
    strong: string;
    focus: string;
  };
  accent: {
    start: string;
    mid: string;
    end: string;
    glow: string;
  };
  semantic: {
    success: string;
    warning: string;
    error: string;
  };
  surface: {
    pressed: string;
    hover: string;
  };
}

function toColorPalette(semantic: SemanticTheme, isDark: boolean): ColorPalette {
  const pressed = isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(20, 21, 26, 0.05)';
  const hover = semantic.surfaceSecondary;

  return {
    scheme: semantic,
    bg: {
      primary: semantic.background,
      secondary: semantic.surfaceSecondary,
      elevated: semantic.surfaceElevated,
      muted: semantic.surfaceMuted,
      inverse: isDark ? semantic.primaryText : semantic.primaryText,
      overlay: semantic.overlay,
    },
    text: {
      primary: semantic.primaryText,
      secondary: semantic.secondaryText,
      muted: semantic.monoMetadata,
      inverse: isDark ? brand.dark.background : '#FFFFFF',
      tertiary: semantic.monoMetadata,
    },
    border: {
      subtle: semantic.hairlineGlass,
      default: semantic.hairlineBorder,
      strong: semantic.hairlineBorder,
      focus: semantic.amethyst,
    },
    accent: {
      start: semantic.interactiveGradient[0],
      mid: semantic.interactiveGradient[1],
      end: semantic.interactiveGradient[2],
      glow: `${semantic.coral}33`,
    },
    semantic: {
      success: semantic.mint,
      warning: semantic.rewardAmber,
      error: semantic.destructive,
    },
    surface: { pressed, hover },
  };
}

export const lightTheme = createLightTheme();
export const darkTheme = createDarkTheme();

export const lightColors = toColorPalette(lightTheme, false);
export const darkColors = toColorPalette(darkTheme, true);

export const hairlineWidth = StyleSheet.hairlineWidth;
