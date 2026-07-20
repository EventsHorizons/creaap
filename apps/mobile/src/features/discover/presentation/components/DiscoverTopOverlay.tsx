import React from 'react';
import { View, Text } from 'react-native';
import { IconButton } from '@design-system/components/IconButton';
import { AppIcon, TabIcons } from '@design-system/icons';
import { pointerEventsBoxNone } from '@design-system/theme/pointer-events';
import { profileHeroIconColor } from '@design-system/patterns/profile-hero-frame';
import { useDesktopLayout } from '@shared/hooks/useDesktopLayout';
import type { DiscoverScreenStyles } from '../screens/discoverScreenStyles';

export interface DiscoverTopOverlayProps {
  styles: DiscoverScreenStyles;
  streak?: number;
  unreadNotifications: number;
  onNotifications: () => void;
  onSearch: () => void;
}

export function DiscoverTopOverlay({
  styles,
  streak,
  unreadNotifications,
  onNotifications,
  onSearch,
}: DiscoverTopOverlayProps) {
  const isDesktop = useDesktopLayout();

  return (
    <View style={[styles.topOverlay, pointerEventsBoxNone]}>
      {streak != null && streak > 1 ? (
        <View style={styles.streakPill}>
          <AppIcon name={TabIcons.sparkles} size={12} color={profileHeroIconColor} />
          <Text style={styles.streakText}>{streak}</Text>
        </View>
      ) : null}
      {!isDesktop ? (
        <View style={styles.topOverlayActions}>
          <IconButton
            onPress={onNotifications}
            accessibilityLabel="Notificaciones"
            style={styles.topOverlayButton}
          >
            <AppIcon name="bell" size={17} color={profileHeroIconColor} />
            {unreadNotifications > 0 ? <View style={styles.notifDot} /> : null}
          </IconButton>
          <IconButton
            onPress={onSearch}
            accessibilityLabel="Buscar"
            style={styles.topOverlayButton}
          >
            <AppIcon name={TabIcons.search} size={17} color={profileHeroIconColor} />
          </IconButton>
        </View>
      ) : null}
    </View>
  );
}