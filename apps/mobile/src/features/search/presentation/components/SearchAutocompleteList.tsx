import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import type { SearchAutocompleteResult } from '@creaap/types';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, hairlineWidth, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { AppIcon } from '@design-system/icons';

interface SearchAutocompleteListProps {
  data?: SearchAutocompleteResult;
  visible: boolean;
  onSelectQuery: (q: string) => void;
  onSelectProfile: (username: string) => void;
}

export function SearchAutocompleteList({
  data,
  visible,
  onSelectQuery,
  onSelectProfile,
}: SearchAutocompleteListProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  if (!visible || !data) return null;

  const hasContent =
    data.queries.length > 0 || data.people.length > 0 || data.tags.length > 0;
  if (!hasContent) return null;

  return (
    <Animated.View entering={FadeInDown.duration(160)} style={styles.wrap}>
      {data.queries.map((q) => (
        <Pressable key={q} style={styles.row} onPress={() => onSelectQuery(q)}>
          <AppIcon name="search" size={16} color={colors.text.secondary} />
          <Text style={styles.text}>{q}</Text>
        </Pressable>
      ))}
      {data.people.map((p) => (
        <Pressable key={p.id} style={styles.row} onPress={() => onSelectProfile(p.username)}>
          {p.avatarUrl ? (
            <Image source={{ uri: p.avatarUrl }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarPh]} />
          )}
          <View style={styles.meta}>
            <Text style={styles.text}>{p.displayName}</Text>
            <Text style={styles.sub}>@{p.username}</Text>
          </View>
        </Pressable>
      ))}
      {data.tags.map((tag) => (
        <Pressable key={tag} style={styles.row} onPress={() => onSelectQuery(tag)}>
          <AppIcon name="layers" size={16} color={colors.text.secondary} />
          <Text style={styles.text}>#{tag.replace(/^#/, '')}</Text>
        </Pressable>
      ))}
    </Animated.View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      marginHorizontal: layout.space.lg,
      marginTop: layout.space.xs,
      borderRadius: 12,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      overflow: 'hidden',
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.md,
      paddingHorizontal: layout.space.md,
      paddingVertical: layout.space.sm,
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
    },
    avatar: { width: 32, height: 32, borderRadius: 16 },
    avatarPh: { backgroundColor: colors.border.subtle },
    meta: { flex: 1 },
    text: {
      ...typography.body,
      fontSize: 14,
      color: colors.text.primary,
      flex: 1,
    },
    sub: {
      ...typography.caption,
      color: colors.text.secondary,
    },
  });
}
