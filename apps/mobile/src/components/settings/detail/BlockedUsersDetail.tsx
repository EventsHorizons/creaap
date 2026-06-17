import React, { useMemo, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, radius, hairlineWidth } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { SettingsEmptyState } from '@/components/settings/SettingsList';
import { useBlockedUsers, useUnblockUser } from '@/hooks/useTrust';
import type { BlockedUserItem } from '@creaap/types';

export function BlockedUsersDetail() {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const router = useRouter();
  const { data, isLoading } = useBlockedUsers();
  const unblock = useUnblockUser();

  const items = data?.data ?? [];

  const handleUnblock = useCallback(
    (userId: string) => {
      if (!userId) return;
      unblock.mutate(userId);
    },
    [unblock],
  );

  if (isLoading) {
    return <ActivityIndicator style={styles.loader} color={colors.text.secondary} />;
  }

  if (items.length === 0) {
    return (
      <SettingsEmptyState
        title="Sin usuarios bloqueados"
        description="Cuando bloquees a alguien, aparecerá aquí. No podrá ver tu perfil ni contactarte."
      />
    );
  }

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.profile.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }: { item: BlockedUserItem }) => (
        <View style={styles.row}>
          <Pressable
            style={styles.profileTap}
            onPress={() => router.push(`/profile/${item.profile.username}`)}
          >
            {item.profile.avatarUrl ? (
              <Image source={{ uri: item.profile.avatarUrl }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatar, styles.avatarPh]} />
            )}
            <View style={styles.rowText}>
              <Text style={styles.name}>{item.profile.displayName}</Text>
              <Text style={styles.meta}>@{item.profile.username}</Text>
            </View>
          </Pressable>
          <Pressable
            onPress={() => handleUnblock(item.profile.userId ?? '')}
            style={styles.unblockBtn}
            accessibilityRole="button"
            accessibilityLabel={`Desbloquear a ${item.profile.displayName}`}
          >
            <Text style={styles.unblockText}>Desbloquear</Text>
          </Pressable>
        </View>
      )}
    />
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    loader: { padding: spacing['2xl'] },
    list: { paddingBottom: spacing['2xl'] },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
      gap: spacing.md,
    },
    profileTap: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
    },
    avatar: { width: 44, height: 44, borderRadius: 22 },
    avatarPh: { backgroundColor: colors.border.subtle },
    rowText: { flex: 1 },
    name: { ...typography.bodyMedium, color: colors.text.primary },
    meta: { ...typography.caption, color: colors.text.secondary, marginTop: 2 },
    unblockBtn: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: radius.full,
      borderWidth: hairlineWidth,
      borderColor: colors.border.strong,
    },
    unblockText: {
      ...typography.caption,
      color: colors.text.secondary,
    },
  });
}
