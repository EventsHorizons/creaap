import React, { useMemo } from 'react';
import { View, Text, Pressable } from 'react-native';
import type { RetentionHome } from '@creaap/types';
import { useTheme } from '@design-system/theme/ThemeContext';
import { AppIcon, TabIcons } from '@design-system/icons';
import { createBannerStyles } from './retentionPanelStyles';

export interface RetentionWelcomeBannerProps {
  home: RetentionHome;
  onDismiss?: () => void;
  compact?: boolean;
}

export function RetentionWelcomeBanner({ home, onDismiss, compact }: RetentionWelcomeBannerProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createBannerStyles(colors), [colors]);
  const { checkIn, summary } = home;
  const message = checkIn.welcomeMessage;

  if (!message && checkIn.streak <= 1 && !compact) return null;

  const activityTotal =
    summary.newFollowers + summary.newLikes + summary.newComments + summary.newMatches;

  return (
    <View style={[styles.banner, compact && styles.bannerCompact]}>
      <View style={styles.row}>
        <View style={styles.textCol}>
          {message ? <Text style={styles.message}>{message}</Text> : null}
          {checkIn.streak > 1 ? (
            <Text style={styles.streak}>{checkIn.streak} días creando conexiones</Text>
          ) : null}
          {!message && activityTotal > 0 ? (
            <Text style={styles.message}>
              {activityTotal} novedades desde tu última visita
            </Text>
          ) : null}
        </View>
        {checkIn.streak > 1 ? (
          <View style={styles.streakBadge}>
            <AppIcon name={TabIcons.sparkles} size={14} color={colors.text.primary} />
            <Text style={styles.streakNum}>{checkIn.streak}</Text>
          </View>
        ) : null}
        {onDismiss ? (
          <Pressable onPress={onDismiss} hitSlop={12} accessibilityLabel="Cerrar">
            <AppIcon name={TabIcons.close} size={16} color={colors.text.tertiary} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}
