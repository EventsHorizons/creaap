import { useCallback, useContext, useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { BottomTabBarHeightCallbackContext } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, layout, hairlineWidth } from '@design-system/theme';
import { TabIcons, type CursorIconName } from '@design-system/icons';
import {
  TAB_META,
  type TabRouteName,
} from '@design-system/theme/tab-bar';
import { getSidebarNavColors, sidebarNavTokens } from '@design-system/theme/sidebar-nav';
import { SidebarNavItem } from './SidebarNavItem';
import { Button } from '@design-system/components/Button';
import { PRODUCT_IDENTITY } from '@core/config/product';
import { NAV } from '@/content/navigationCopy';
import { useTabUnreadNotifications } from '@core/providers/TabDataProvider';
import { wrapPressForWeb } from '@shared/utils/webA11y';

const TAB_ICON: Record<TabRouteName, CursorIconName> = {
  discover: TabIcons.discover,
  feed: TabIcons.feed,
  'create-placeholder': TabIcons.create,
  connect: TabIcons.connect,
  profile: TabIcons.profile,
};

const MAIN_TABS: TabRouteName[] = ['discover', 'feed', 'connect', 'profile'];

type SecondaryRoute = 'notifications' | 'search' | 'library' | 'settings';

const SECONDARY_NAV: { route: SecondaryRoute; icon: CursorIconName; label: string; href: string }[] = [
  { route: 'notifications', icon: 'bell', label: NAV.screenNotifications, href: '/(tabs)/notifications' },
  { route: 'search', icon: TabIcons.search, label: 'Buscar', href: '/search' },
  { route: 'library', icon: TabIcons.library, label: NAV.screenLibrary, href: '/library' },
  { route: 'settings', icon: TabIcons.settings, label: 'Ajustes', href: '/settings' },
];

export function DesktopSidebar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { theme, isDark } = useTheme();
  const colors = getSidebarNavColors(theme, isDark);
  const unreadNotifications = useTabUnreadNotifications();
  const onHeightChange = useContext(BottomTabBarHeightCallbackContext);

  const styles = useMemo(
    () => createStyles(colors, insets.top),
    [colors, insets.top],
  );

  const activeRouteName = state.routes[state.index]?.name;

  const navigateTab = useCallback(
    (routeName: TabRouteName) => {
      const route = state.routes.find((r) => r.name === routeName);
      if (!route) return;
      const globalIndex = state.routes.findIndex((r) => r.key === route.key);
      const isFocused = state.index === globalIndex;
      const event = navigation.emit({
        type: 'tabPress',
        target: route.key,
        canPreventDefault: true,
      });
      if (!isFocused && !event.defaultPrevented) {
        navigation.navigate(routeName);
      }
    },
    [navigation, state.index, state.routes],
  );

  const onLayout = useCallback(() => {
    onHeightChange?.(0);
  }, [onHeightChange]);

  return (
    <View style={styles.shell} onLayout={onLayout}>
      <View style={styles.brandRow}>
        <Text style={styles.brand}>{PRODUCT_IDENTITY.displayName}</Text>
      </View>

      <View style={styles.section}>
        {MAIN_TABS.map((routeName) => {
          const meta = TAB_META[routeName];
          return (
            <SidebarNavItem
              key={routeName}
              icon={TAB_ICON[routeName]}
              label={meta.accessibilityLabel}
              isFocused={activeRouteName === routeName}
              onPress={() => navigateTab(routeName)}
            />
          );
        })}
      </View>

      <View style={styles.divider} />

      <View style={styles.section}>
        {SECONDARY_NAV.map((item) => (
          <SidebarNavItem
            key={item.route}
            icon={item.icon}
            label={item.label}
            isFocused={activeRouteName === item.route}
            badge={item.route === 'notifications' ? unreadNotifications : undefined}
            onPress={() => router.push(item.href as never)}
          />
        ))}
      </View>

      <View style={styles.footer}>
        <Button
          title={NAV.tabCreate}
          variant="primary"
          onPress={wrapPressForWeb(() => router.push('/create'))}
          fullWidth
        />
      </View>
    </View>
  );
}

function createStyles(colors: ReturnType<typeof getSidebarNavColors>, topInset: number) {
  return StyleSheet.create({
    shell: {
      width: sidebarNavTokens.width,
      flex: 1,
      paddingTop: topInset + layout.space.sm,
      paddingBottom: layout.space.lg,
      backgroundColor: colors.barBackground,
      borderRightWidth: hairlineWidth,
      borderRightColor: colors.hairline,
    },
    brandRow: {
      minHeight: sidebarNavTokens.brandHeight,
      paddingHorizontal: layout.space.lg,
      justifyContent: 'center',
      marginBottom: layout.space.sm,
    },
    brand: {
      ...typography.title,
      fontSize: 22,
      lineHeight: 28,
      letterSpacing: -0.5,
      color: colors.iconActive,
    },
    section: {
      gap: layout.space.xs,
      paddingHorizontal: layout.space.sm,
    },
    divider: {
      height: hairlineWidth,
      backgroundColor: colors.hairline,
      marginVertical: layout.space.md,
      marginHorizontal: layout.space.lg,
    },
    footer: {
      marginTop: 'auto',
      paddingHorizontal: layout.space.lg,
      paddingTop: layout.space.lg,
    },
  });
}
