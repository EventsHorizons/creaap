import { useCallback, useMemo, useContext, useEffect, useRef } from 'react';
import { View, StyleSheet, LayoutChangeEvent } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { BottomTabBarHeightCallbackContext } from '@react-navigation/bottom-tabs';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useTheme } from '@design-system/theme/ThemeContext';
import { hairlineWidth } from '@design-system/theme';
import { pointerEventsNone } from '@design-system/theme/pointer-events';
import {
  tabBarTokens,
  TAB_META,
  VISIBLE_TAB_ROUTES,
  getTabBarColors,
  type TabRouteName,
} from '@design-system/theme/tab-bar';
import { TabIcons, type CursorIconName } from '@design-system/icons';
import { TabBarItem } from '@design-system/navigation/TabBarItem';
import { TabBarCreateButton } from '@design-system/navigation/TabBarCreateButton';
import { useExperience } from '@shared/hooks/useExperience';
import { useDesktopLayout } from '@shared/hooks/useDesktopLayout';

const TAB_ICON: Record<TabRouteName, CursorIconName> = {
  discover: TabIcons.discover,
  feed: TabIcons.feed,
  'create-placeholder': TabIcons.create,
  connect: TabIcons.connect,
  profile: TabIcons.profile,
};

const CREATE_INDEX = VISIBLE_TAB_ROUTES.indexOf('create-placeholder');
const INDICATOR = tabBarTokens.indicatorSize;

export function BottomTabBar({ state, navigation }: BottomTabBarProps) {
  const isDesktop = useDesktopLayout();
  const insets = useSafeAreaInsets();
  const { theme, isDark } = useTheme();
  const { preset } = useExperience();
  const spring = useMemo(
    () => ({ ...tabBarTokens.spring, ...preset.spring }),
    [preset.spring],
  );
  const colors = getTabBarColors(theme, isDark);
  const onHeightChange = useContext(BottomTabBarHeightCallbackContext);
  const styles = useMemo(
    () => createStyles(colors, insets.bottom),
    [colors, insets.bottom],
  );

  // Solo estas 5 rutas — nunca renderizar library ni otras rutas del navigator.
  const routes = VISIBLE_TAB_ROUTES.map((name) => {
    const route = state.routes.find((r) => r.name === name);
    return route ? { ...route, name: name as TabRouteName } : null;
  }).filter((route): route is NonNullable<typeof route> => route !== null);

  const activeVisibleIndex = routes.findIndex((route) => {
    const globalIndex = state.routes.findIndex((r) => r.key === route.key);
    return state.index === globalIndex;
  });

  const slotCenterX = useRef<(number | undefined)[]>([]);
  const indicatorX = useSharedValue(0);

  const moveIndicatorToIndex = useCallback(
    (index: number) => {
      if (index < 0 || index === CREATE_INDEX) return;
      const center = slotCenterX.current[index];
      if (center === undefined) return;
      indicatorX.value = withSpring(center - INDICATOR / 2, spring);
    },
    [indicatorX, spring],
  );

  useEffect(() => {
    moveIndicatorToIndex(activeVisibleIndex);
  }, [activeVisibleIndex, moveIndicatorToIndex]);

  const onSlotLayout = useCallback(
    (index: number, e: LayoutChangeEvent) => {
      const { x, width } = e.nativeEvent.layout;
      slotCenterX.current[index] = x + width / 2;
      if (index === activeVisibleIndex) {
        moveIndicatorToIndex(index);
      }
    },
    [activeVisibleIndex, moveIndicatorToIndex],
  );

  const onBarLayout = useCallback(
    (e: LayoutChangeEvent) => {
      onHeightChange?.(e.nativeEvent.layout.height);
    },
    [onHeightChange],
  );

  useEffect(() => {
    if (isDesktop) {
      onHeightChange?.(0);
    }
  }, [isDesktop, onHeightChange]);

  if (isDesktop) {
    return null;
  }

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorX.value }],
  }));

  const showIndicator =
    activeVisibleIndex >= 0 && activeVisibleIndex !== CREATE_INDEX;

  return (
    <View style={styles.bar} onLayout={onBarLayout}>
      <View style={styles.row}>
        {showIndicator ? (
          <Animated.View
            style={[styles.indicator, indicatorStyle, pointerEventsNone]}
          />
        ) : null}

        {routes.map((route, index) => {
          const globalIndex = state.routes.findIndex((r) => r.key === route.key);
          const isFocused = state.index === globalIndex;
          const meta = TAB_META[route.name];
          const iconName = TAB_ICON[route.name];

          return (
            <View
              key={route.key}
              style={styles.slot}
              onLayout={(e) => onSlotLayout(index, e)}
            >
              {meta.isCreate ? (
                <TabBarCreateButton onPress={() => router.push('/create')} />
              ) : (
                <TabBarItem
                  icon={iconName}
                  accessibilityLabel={meta.accessibilityLabel}
                  isFocused={isFocused}
                  onPress={() => {
                    const event = navigation.emit({
                      type: 'tabPress',
                      target: route.key,
                      canPreventDefault: true,
                    });
                    if (!isFocused && !event.defaultPrevented) {
                      navigation.navigate(route.name);
                    }
                  }}
                  onLongPress={() => {
                    navigation.emit({ type: 'tabLongPress', target: route.key });
                  }}
                />
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
}

function createStyles(
  colors: ReturnType<typeof getTabBarColors>,
  bottomInset: number,
) {
  const indicatorTop = (tabBarTokens.barHeight - INDICATOR) / 2;

  return StyleSheet.create({
    bar: {
      minHeight: tabBarTokens.barHeight + bottomInset,
      paddingBottom: bottomInset,
      paddingHorizontal: tabBarTokens.barInsetX,
      backgroundColor: colors.barBackground,
      borderTopWidth: hairlineWidth,
      borderTopColor: colors.hairline,
    },
    row: {
      position: 'relative',
      flexDirection: 'row',
      alignItems: 'center',
      height: tabBarTokens.barHeight,
    },
    slot: {
      flex: 1,
      height: tabBarTokens.barHeight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    indicator: {
      position: 'absolute',
      top: indicatorTop,
      left: 0,
      width: INDICATOR,
      height: INDICATOR,
      borderRadius: INDICATOR / 2,
      backgroundColor: colors.capsuleFill,
      borderWidth: hairlineWidth,
      borderColor: colors.capsuleBorder,
    },
  });
}
