import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, layout, hairlineWidth } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';

export interface AuthorRowProps {
  displayName: string;
  meta?: string;
  avatarUrl?: string | null;
  onPress?: () => void;
}

export function AuthorRow({ displayName, meta, avatarUrl, onPress }: AuthorRowProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const content = (
    <>
      {avatarUrl ? (
        <Image source={{ uri: avatarUrl }} style={styles.avatar} />
      ) : (
        <View style={[styles.avatar, styles.avatarPh]} />
      )}
      <View style={styles.textCol}>
        <Text style={styles.name}>{displayName}</Text>
        {meta ? <Text style={styles.meta}>{meta}</Text> : null}
      </View>
    </>
  );

  if (onPress) {
    return (
      <Pressable style={styles.row} onPress={onPress} accessibilityRole="button">
        {content}
      </Pressable>
    );
  }

  return <View style={styles.row}>{content}</View>;
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.md,
    },
    avatar: {
      width: 36,
      height: 36,
      borderRadius: layout.radius.sm,
    },
    avatarPh: {
      backgroundColor: colors.border.subtle,
    },
    textCol: { flex: 1 },
    name: {
      ...typography.bodyMedium,
      fontSize: 14,
      letterSpacing: -0.1,
      color: colors.text.primary,
    },
    meta: {
      ...typography.mono,
      fontSize: 11,
      color: colors.text.secondary,
      textTransform: 'lowercase',
    },
  });
}
