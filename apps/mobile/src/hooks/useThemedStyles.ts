import { useMemo } from 'react';
import { useTheme } from '@/theme/ThemeContext';
import type { ColorPalette } from '@/theme/palettes';

export function useThemedStyles<T>(factory: (colors: ColorPalette) => T): T {
  const { colors } = useTheme();
  return useMemo(() => factory(colors), [colors, factory]);
}
