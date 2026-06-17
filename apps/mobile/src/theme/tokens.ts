/**
 * Creaap Brand Tokens — editorial creative platform
 * Amethyst = identity · Coral = action · Ivory/Ink = structure
 * Spotify-inspired depth: enveloping dark, editorial light, accent on interaction only.
 */
export const brand = {
  light: {
    background: '#F5F2EB',
    surface: '#FFFFFF',
    surfaceSecondary: '#EDE8E0',
    surfaceElevated: '#FFFFFF',
    surfaceMuted: '#F0EBE4',
    textPrimary: '#14151A',
    textSecondary: '#5E616D',
    border: '#E0D9D0',
    borderSubtle: '#EBE5DC',
    amethyst: '#7B61FF',
    violetBloom: '#9A7BFF',
    coral: '#FF6B5B',
    mint: '#5CBF9A',
    rewardAmber: '#E2B65A',
  },
  dark: {
    background: '#0A0B0F',
    surface: '#12151C',
    surfaceSecondary: '#1A1E28',
    surfaceElevated: '#1E222D',
    surfaceMuted: '#151820',
    textPrimary: '#F6F2EC',
    textSecondary: '#9BA0AE',
    border: '#2A3040',
    borderSubtle: '#222733',
    amethyst: '#8B74FF',
    violetBloom: '#A48AFF',
    coral: '#FF7160',
    mint: '#6BD0AB',
    rewardAmber: '#E2B65A',
  },
} as const;

/** @deprecated legacy aliases — prefer brand.light / brand.dark */
export const colorTokens = {
  Destructive: '#FF2A55',
  ...brand.light,
  ...brand.dark,
  Canvas: brand.dark.background,
  Surface: brand.dark.surface,
  SurfaceRaised: brand.dark.surfaceSecondary,
} as const;

export type ColorToken = keyof typeof colorTokens;

/** Wave gradient — Amethyst → Violet → Coral (press / match / success only) */
export const interactiveGradient = {
  light: [brand.light.amethyst, brand.light.violetBloom, brand.light.coral] as const,
  dark: [brand.dark.amethyst, brand.dark.violetBloom, brand.dark.coral] as const,
};

export const accentGradient = interactiveGradient;
