import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput } from 'react-native';
import { useTheme } from '@/theme/ThemeContext';
import { layout, typography, fonts, icon, hairlineWidth } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { AppIcon } from '@/components/ui/Icon';
import { IconButton } from '@/components/ui/IconButton';
import { FEED_SEARCH_PLACEHOLDER } from './constants';
import { NAV } from '@/content/navigationCopy';

interface FeedTopBarProps {
  query: string;
  onChangeQuery: (value: string) => void;
  onOpenAdvancedSearch: () => void;
  onNotifications: () => void;
  unreadCount?: number;
}

export function FeedTopBar({
  query,
  onChangeQuery,
  onOpenAdvancedSearch,
  onNotifications,
  unreadCount = 0,
}: FeedTopBarProps) {
  const { colors, theme } = useTheme();
  const styles = useMemo(() => createStyles(colors, theme), [colors, theme]);

  return (
    <View style={styles.bar}>
      <View style={styles.titleRow}>
        <Text style={styles.screenTitle}>{NAV.tabFeed}</Text>
      </View>

      <View style={styles.toolsRow}>
        <View style={styles.searchWrap}>
          <Pressable
            onPress={onOpenAdvancedSearch}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel="Búsqueda avanzada"
          >
            <AppIcon name="search" size={icon.sm} color={colors.text.tertiary} />
          </Pressable>
          <TextInput
            value={query}
            onChangeText={onChangeQuery}
            placeholder={FEED_SEARCH_PLACEHOLDER}
            placeholderTextColor={colors.text.tertiary}
            style={styles.searchInput}
            returnKeyType="search"
            autoCorrect={false}
            autoCapitalize="none"
            onSubmitEditing={onOpenAdvancedSearch}
          />
        </View>

        <View style={styles.notifWrap}>
          <IconButton onPress={onNotifications} accessibilityLabel="Notificaciones" size="md" variant="ghost">
            <AppIcon name="bell" size={18} color={colors.text.primary} />
          </IconButton>
          {unreadCount > 0 ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{unreadCount > 9 ? '9+' : unreadCount}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
}

function createStyles(colors: ColorPalette, theme: import('@/theme/palettes').SemanticTheme) {
  return StyleSheet.create({
    bar: {
      paddingHorizontal: layout.space.lg,
      paddingTop: layout.space.md,
      paddingBottom: layout.space.sm,
      gap: layout.space.sm,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    screenTitle: {
      ...typography.title,
      fontSize: 26,
      lineHeight: 32,
      letterSpacing: -0.75,
      color: colors.text.primary,
    },
    toolsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.sm,
    },
    searchWrap: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.xs,
      minHeight: 38,
      paddingHorizontal: layout.space.md,
      borderRadius: layout.radius.pill,
      backgroundColor: theme.surfaceMuted,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    searchInput: {
      flex: 1,
      ...typography.body,
      fontSize: 14,
      color: colors.text.primary,
      paddingVertical: layout.space.xs,
    },
    notifWrap: {
      position: 'relative',
    },
    badge: {
      position: 'absolute',
      top: 6,
      right: 6,
      minWidth: 16,
      height: 16,
      borderRadius: 8,
      paddingHorizontal: 4,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.coral,
    },
    badgeText: {
      fontSize: 10,
      fontFamily: fonts.sansSemiBold,
      color: theme.onBrand,
      lineHeight: 12,
    },
  });
}
