import { brand, interactiveGradient, primitive } from './color.primitive';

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
  /** Primary CTA — inverted surface (Studio Silence) */
  buttonPrimaryBg: string;
  buttonPrimaryFg: string;
  focusRing: string;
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
  interactive: {
    primaryBg: string;
    primaryFg: string;
  };
}

export type ThemeMode = 'light' | 'dark' | 'highContrast';

/** Brand slice used to build SemanticTheme */
interface BrandSlice {
  background: string;
  surface: string;
  surfaceSecondary: string;
  surfaceElevated: string;
  surfaceMuted: string;
  textPrimary: string;
  textSecondary: string;
  border: string;
  borderSubtle: string;
  amethyst: string;
  violetBloom: string;
  coral: string;
  mint: string;
  rewardAmber: string;
}

function baseSemantic(
  b: BrandSlice,
  gradient: readonly [string, string, string],
  opts: {
    overlay: string;
    skeletonHighlight: string;
    buttonPrimaryBg: string;
    buttonPrimaryFg: string;
    focusRing: string;
    destructive?: string;
  },
): SemanticTheme {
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
    destructive: opts.destructive ?? primitive.studio.rose,
    onBrand: '#FFFFFF',
    onAccent: '#FFFFFF',
    overlay: opts.overlay,
    skeletonBase: b.surfaceSecondary,
    skeletonHighlight: opts.skeletonHighlight,
    chipSurface: b.surface,
    chipBorder: b.borderSubtle,
    blurIntensity: 0,
    buttonPrimaryBg: opts.buttonPrimaryBg,
    buttonPrimaryFg: opts.buttonPrimaryFg,
    focusRing: opts.focusRing,
  };
}

export function createLightTheme(): SemanticTheme {
  const b = brand.light;
  return baseSemantic(b, interactiveGradient.light, {
    overlay: 'rgba(18, 19, 24, 0.52)',
    skeletonHighlight: b.surfaceMuted,
    buttonPrimaryBg: primitive.ink[900],
    buttonPrimaryFg: primitive.chalk[100],
    focusRing: b.amethyst,
  });
}

export function createDarkTheme(): SemanticTheme {
  const b = brand.dark;
  return baseSemantic(b, interactiveGradient.dark, {
    overlay: 'rgba(8, 9, 12, 0.88)',
    skeletonHighlight: b.surfaceElevated,
    buttonPrimaryBg: primitive.chalk[100],
    buttonPrimaryFg: primitive.ink[900],
    focusRing: b.amethyst,
  });
}

/** High contrast — derived from system light/dark preference */
export function createHighContrastTheme(isDarkBase: boolean): SemanticTheme {
  if (isDarkBase) {
    const b = {
      background: primitive.hc.black,
      surface: primitive.hc.black,
      surfaceSecondary: '#1A1A1A',
      surfaceElevated: '#1A1A1A',
      surfaceMuted: '#0D0D0D',
      textPrimary: primitive.hc.white,
      textSecondary: '#E0E0E0',
      border: primitive.hc.white,
      borderSubtle: '#CCCCCC',
      amethyst: primitive.hc.primaryDark,
      violetBloom: primitive.hc.primaryDark,
      coral: '#FF8A80',
      mint: '#80E8B0',
      rewardAmber: '#FFE082',
    };
    return baseSemantic(b, [b.amethyst, b.amethyst, b.coral] as const, {
      overlay: 'rgba(0, 0, 0, 0.92)',
      skeletonHighlight: '#333333',
      buttonPrimaryBg: primitive.hc.white,
      buttonPrimaryFg: primitive.hc.black,
      focusRing: primitive.hc.primaryDark,
      destructive: '#FF6B8A',
    });
  }

  const b = {
    background: primitive.hc.white,
    surface: primitive.hc.white,
    surfaceSecondary: '#F5F5F5',
    surfaceElevated: primitive.hc.white,
    surfaceMuted: '#FAFAFA',
    textPrimary: primitive.hc.black,
    textSecondary: '#333333',
    border: primitive.hc.black,
    borderSubtle: '#666666',
    amethyst: primitive.hc.primaryLight,
    violetBloom: primitive.hc.primaryLight,
    coral: '#C0392B',
    mint: '#1E8449',
    rewardAmber: '#B7950B',
  };
  return baseSemantic(b, [b.amethyst, b.amethyst, b.coral] as const, {
    overlay: 'rgba(0, 0, 0, 0.75)',
    skeletonHighlight: '#EEEEEE',
    buttonPrimaryBg: primitive.hc.black,
    buttonPrimaryFg: primitive.hc.white,
    focusRing: primitive.hc.primaryLight,
    destructive: '#C0392B',
  });
}

function toColorPalette(semantic: SemanticTheme, isDark: boolean): ColorPalette {
  const pressed = isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(18, 19, 24, 0.05)';
  const hover = semantic.surfaceSecondary;

  return {
    scheme: semantic,
    bg: {
      primary: semantic.background,
      secondary: semantic.surfaceSecondary,
      elevated: semantic.surfaceElevated,
      muted: semantic.surfaceMuted,
      inverse: semantic.buttonPrimaryBg,
      overlay: semantic.overlay,
    },
    text: {
      primary: semantic.primaryText,
      secondary: semantic.secondaryText,
      muted: semantic.monoMetadata,
      inverse: semantic.buttonPrimaryFg,
      tertiary: semantic.monoMetadata,
    },
    border: {
      subtle: semantic.hairlineGlass,
      default: semantic.hairlineBorder,
      strong: semantic.hairlineBorder,
      focus: semantic.focusRing,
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
    interactive: {
      primaryBg: semantic.buttonPrimaryBg,
      primaryFg: semantic.buttonPrimaryFg,
    },
  };
}

export const lightTheme = createLightTheme();
export const darkTheme = createDarkTheme();
export const lightColors = toColorPalette(lightTheme, false);
export const darkColors = toColorPalette(darkTheme, true);

export function buildThemePalette(mode: ThemeMode, systemIsDark: boolean): {
  theme: SemanticTheme;
  colors: ColorPalette;
  isDark: boolean;
  isHighContrast: boolean;
} {
  if (mode === 'highContrast') {
    const isDark = systemIsDark;
    const theme = createHighContrastTheme(isDark);
    return {
      theme,
      colors: toColorPalette(theme, isDark),
      isDark,
      isHighContrast: true,
    };
  }
  const isDark = mode === 'dark';
  const theme = isDark ? createDarkTheme() : createLightTheme();
  return {
    theme,
    colors: toColorPalette(theme, isDark),
    isDark,
    isHighContrast: false,
  };
}

export function createHighContrastLightTheme(): SemanticTheme {
  return createHighContrastTheme(false);
}

export function createHighContrastDarkTheme(): SemanticTheme {
  return createHighContrastTheme(true);
}

export const highContrastLightColors = toColorPalette(createHighContrastLightTheme(), false);
export const highContrastDarkColors = toColorPalette(createHighContrastDarkTheme(), true);
