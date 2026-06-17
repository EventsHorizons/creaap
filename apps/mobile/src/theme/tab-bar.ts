/** Creaap Tab Bar — minimal · icon-only · brand accent on active */

import type { SemanticTheme } from './palettes';

export const tabBarTokens = {
  barHeight: 52,
  barInsetX: 12,
  indicatorSize: 34,
  iconBox: 22,
  iconSize: 18,
  stroke: 1.35,
  spring: { damping: 24, stiffness: 380, mass: 0.75 },
  pressScale: 0.92,
} as const;

export type TabRouteName =
  | 'discover'
  | 'feed'
  | 'create-placeholder'
  | 'connect'
  | 'profile';

import { NAV } from '@/content/navigationCopy';

export const TAB_META: Record<
  TabRouteName,
  { accessibilityLabel: string; isCreate?: boolean }
> = {
  discover: { accessibilityLabel: NAV.tabDiscover },
  feed: { accessibilityLabel: NAV.tabFeed },
  'create-placeholder': { accessibilityLabel: NAV.tabCreate, isCreate: true },
  connect: { accessibilityLabel: NAV.tabConnect },
  profile: { accessibilityLabel: NAV.tabProfile },
};

export const VISIBLE_TAB_ROUTES: TabRouteName[] = [
  'discover',
  'feed',
  'create-placeholder',
  'connect',
  'profile',
];

export function getTabBarColors(theme: SemanticTheme, isDark: boolean) {
  return {
    barBackground: theme.background,
    hairline: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(20, 21, 26, 0.06)',
    iconInactive: theme.secondaryText,
    iconActive: theme.amethyst,
    capsuleFill: isDark ? 'rgba(139, 116, 255, 0.12)' : 'rgba(123, 97, 255, 0.1)',
    capsuleBorder: isDark ? 'rgba(139, 116, 255, 0.22)' : 'rgba(123, 97, 255, 0.18)',
  };
}

export function tabBarTotalHeight(bottomInset: number) {
  return tabBarTokens.barHeight + Math.max(bottomInset, 0);
}
