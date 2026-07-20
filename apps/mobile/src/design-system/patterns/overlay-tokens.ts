import { primitive } from '@design-system/theme/tokens/color.primitive';

/** Tokenized overlays for media cards (Discover, Profile hero) */
export const mediaOverlay = {
  textPrimary: primitive.chalk[100],
  textSecondary: 'rgba(244, 241, 235, 0.65)',
  textMuted: 'rgba(244, 241, 235, 0.75)',
  avatarBg: 'rgba(255, 255, 255, 0.12)',
  avatarBorder: 'rgba(255, 255, 255, 0.18)',
  chipBg: 'rgba(255, 255, 255, 0.1)',
  chipBorder: 'rgba(255, 255, 255, 0.14)',
  chipBgStrong: 'rgba(255, 255, 255, 0.14)',
  chipBorderStrong: 'rgba(246, 242, 236, 0.28)',
  hintText: 'rgba(255, 255, 255, 0.85)',
  hintLabel: 'rgba(244, 241, 235, 0.82)',
  hintLabelStrong: 'rgba(244, 241, 235, 0.92)',
  heroControlBg: 'rgba(0, 0, 0, 0.38)',
  heroControlBorder: 'rgba(255, 255, 255, 0.16)',
  mediaScrimSoft: 'rgba(0, 0, 0, 0.2)',
  mediaScrimStrong: 'rgba(0, 0, 0, 0.55)',
  mediaScrimMid: 'rgba(0, 0, 0, 0.48)',
} as const;

export const mediaFadeGradient = {
  discover: ['transparent', 'rgba(8, 8, 10, 0.45)', 'rgba(8, 8, 10, 0.88)'] as const,
  discoverLocations: [0.5, 0.78, 1] as const,
  profileHero: ['rgba(0,0,0,0.15)', 'rgba(0,0,0,0.05)', 'rgba(0,0,0,0.55)'] as const,
  profileHeroLocations: [0, 0.45, 1] as const,
};

export function swipeEdgeColor(kind: 'like' | 'inspire', isDark: boolean): string {
  if (kind === 'like') {
    return isDark ? 'rgba(255, 113, 96, 0.92)' : 'rgba(255, 107, 91, 0.92)';
  }
  return isDark ? 'rgba(139, 116, 255, 0.88)' : 'rgba(123, 97, 255, 0.88)';
}
