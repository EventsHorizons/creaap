/** Creaap Desktop Sidebar — Studio Silence · icon + label · web only */

import { layout } from './layout';
import type { SemanticTheme } from './palettes';
import { getTabBarColors } from './tab-bar';

export const sidebarNavTokens = {
  width: layout.shell.sidebarWidth,
  brandHeight: 56,
  itemHeight: 44,
  iconSize: 18,
  stroke: 1.5,
  iconBox: 22,
  pressScale: 0.98,
} as const;

export function getSidebarNavColors(theme: SemanticTheme, isDark: boolean) {
  return getTabBarColors(theme, isDark);
}
