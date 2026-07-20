import { useContext } from 'react';
import { Platform } from 'react-native';
import { BottomTabBarHeightContext } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tabBarTokens } from '@design-system/theme/tab-bar';
import { useDesktopLayout } from '@shared/hooks/useDesktopLayout';

/** Tab bar height without throwing when rendered outside Bottom Tab Navigator (e.g. stack profile). */
export function useSafeTabBarHeight(enabled = true): number {
  const isDesktop = useDesktopLayout();
  const contextHeight = useContext(BottomTabBarHeightContext);
  const insets = useSafeAreaInsets();

  if (!enabled) return 0;
  if (Platform.OS === 'web' && isDesktop) return 0;
  if (contextHeight !== undefined) return contextHeight;
  return tabBarTokens.barHeight + insets.bottom;
}
