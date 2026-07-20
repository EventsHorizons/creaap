/**
 * Studio Silence — primitivos de color Scelu 3.0
 * No consumir directamente en componentes; usar SemanticTheme / ColorPalette.
 */
export const primitive = {
  ink: {
    900: '#121318',
    600: '#5C6070',
    400: '#8E93A3',
  },
  paper: {
    50: '#F7F5F0',
    100: '#FFFFFF',
    200: '#EDE9E2',
    300: '#E3DDD4',
  },
  void: {
    950: '#08090C',
    900: '#101218',
    800: '#181C26',
    700: '#222836',
    600: '#2A3040',
  },
  chalk: {
    100: '#F4F1EB',
    300: '#A8ADBD',
  },
  studio: {
    violet: '#6E5CE6',
    violetSoft: '#9285F0',
    coral: '#E05A4C',
    sage: '#4FA882',
    amber: '#D4A843',
    rose: '#E84865',
  },
  /** High contrast — WCAG AAA targets */
  hc: {
    black: '#000000',
    white: '#FFFFFF',
    primaryLight: '#4A3BBF',
    primaryDark: '#B8AEFF',
  },
} as const;

/** Brand aliases — compat con tokens.ts / features existentes */
export const brand = {
  light: {
    background: primitive.paper[50],
    surface: primitive.paper[100],
    surfaceSecondary: primitive.paper[200],
    surfaceElevated: primitive.paper[100],
    surfaceMuted: '#F0EBE4',
    textPrimary: primitive.ink[900],
    textSecondary: primitive.ink[600],
    border: primitive.paper[300],
    borderSubtle: '#EBE5DC',
    amethyst: primitive.studio.violet,
    violetBloom: primitive.studio.violetSoft,
    coral: primitive.studio.coral,
    mint: primitive.studio.sage,
    rewardAmber: primitive.studio.amber,
  },
  dark: {
    background: primitive.void[950],
    surface: primitive.void[900],
    surfaceSecondary: primitive.void[800],
    surfaceElevated: '#1E222D',
    surfaceMuted: '#151820',
    textPrimary: primitive.chalk[100],
    textSecondary: primitive.chalk[300],
    border: primitive.void[600],
    borderSubtle: primitive.void[700],
    amethyst: '#8B74FF',
    violetBloom: '#A48AFF',
    coral: '#FF7160',
    mint: '#6BD0AB',
    rewardAmber: primitive.studio.amber,
  },
} as const;

export const interactiveGradient = {
  light: [brand.light.amethyst, brand.light.violetBloom, brand.light.coral] as const,
  dark: [brand.dark.amethyst, brand.dark.violetBloom, brand.dark.coral] as const,
};

export const accentGradient = interactiveGradient;
