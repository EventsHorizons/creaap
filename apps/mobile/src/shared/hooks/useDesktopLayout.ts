import { Platform, useWindowDimensions } from 'react-native';
import { layout } from '@design-system/theme';

/** True on web when viewport ≥ desktop breakpoint (768px). Native always false. */
export function useDesktopLayout(breakpoint: number = layout.breakpoint.desktop): boolean {
  const { width } = useWindowDimensions();
  return Platform.OS === 'web' && width >= breakpoint;
}
