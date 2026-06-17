import { useContext } from 'react';
import { BottomTabBarHeightContext } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tabBarTokens } from '@/theme/tab-bar';

/** Tab bar height without throwing when rendered outside Bottom Tab Navigator (e.g. stack profile). */
export function useSafeTabBarHeight(enabled = true): number {
  const contextHeight = useContext(BottomTabBarHeightContext);
  const insets = useSafeAreaInsets();

  if (!enabled) return 0;
  if (contextHeight !== undefined) return contextHeight;
  return tabBarTokens.barHeight + insets.bottom;
}
