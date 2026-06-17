import React, { useMemo } from 'react';
import { View, StyleSheet, Pressable, Text } from 'react-native';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, fonts, radius, hairlineWidth } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { CreativeActionButton } from '@/components/ui/CreativeActionButton';

interface ProfileActionBarProps {
  isOwnProfile: boolean;
  isFollowing: boolean;
  isSaved: boolean;
  onFollow: () => void;
  onMessage: () => void;
  onCollaborate: () => void;
  onSave: () => void;
  onShare: () => void;
  onEditProfile: () => void;
}

export function ProfileActionBar({
  isOwnProfile,
  isFollowing,
  isSaved,
  onFollow,
  onMessage,
  onCollaborate,
  onSave,
  onShare,
  onEditProfile,
}: ProfileActionBarProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  if (isOwnProfile) {
    return (
      <Pressable
        onPress={onEditProfile}
        style={({ pressed }) => [styles.editBtn, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel="Editar perfil"
      >
        <Text style={styles.editLabel}>Editar perfil</Text>
      </Pressable>
    );
  }

  return (
    <View style={styles.row}>
      <CreativeActionButton
        action="follow"
        active={isFollowing}
        onPress={onFollow}
        variant="surface"
      />
      <CreativeActionButton action="message" onPress={onMessage} variant="surface" />
      <CreativeActionButton action="collaborate" onPress={onCollaborate} variant="surface" />
      <CreativeActionButton action="save" active={isSaved} onPress={onSave} variant="surface" />
      <CreativeActionButton action="share" onPress={onShare} variant="surface" />
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: spacing.sm,
    },
    editBtn: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: spacing.md,
      borderRadius: radius.lg,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.strong,
    },
    editLabel: {
      ...typography.bodyMedium,
      fontFamily: fonts.semiBold,
      color: colors.text.primary,
    },
    pressed: {
      opacity: 0.72,
    },
  });
}
