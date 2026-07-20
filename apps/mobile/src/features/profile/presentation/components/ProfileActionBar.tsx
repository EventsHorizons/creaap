import React, { useMemo } from 'react';
import { View, StyleSheet, Pressable, Text } from 'react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, fonts, hairlineWidth, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { CreativeActionButton } from '@design-system/components/CreativeActionButton';
import { getInteractionRule } from '@features/social/domain/interaction-rules';

interface ProfileActionBarProps {
  isOwnProfile: boolean;
  isFollowing: boolean;
  isSaved: boolean;
  loading?: {
    follow?: boolean;
    save?: boolean;
    collaborate?: boolean;
    share?: boolean;
  };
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
  loading = {},
  onFollow,
  onMessage,
  onCollaborate,
  onSave,
  onShare,
  onEditProfile,
}: ProfileActionBarProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const saveRule = getInteractionRule('save');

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
        loading={loading.follow}
        disabled={loading.follow}
        onPress={onFollow}
        variant="surface"
        accessibilityLabel={isFollowing ? 'Siguiendo' : 'Seguir creativo'}
      />
      <CreativeActionButton action="message" onPress={onMessage} variant="surface" />
      <CreativeActionButton
        action="collaborate"
        loading={loading.collaborate}
        disabled={loading.collaborate}
        onPress={onCollaborate}
        variant="surface"
      />
      <CreativeActionButton
        action="save"
        active={isSaved}
        loading={loading.save}
        disabled={loading.save}
        onPress={onSave}
        variant="surface"
        accessibilityLabel={isSaved ? saveRule.activeLabel : saveRule.label}
      />
      <CreativeActionButton
        action="share"
        loading={loading.share}
        disabled={loading.share}
        onPress={onShare}
        variant="surface"
      />
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: layout.space.sm,
    },
    editBtn: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: layout.space.md,
      borderRadius: layout.radius.md,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.strong,
    },
    editLabel: {
      ...typography.bodyMedium,
      fontFamily: fonts.sansSemiBold,
      color: colors.text.primary,
    },
    pressed: {
      opacity: 0.72,
    },
  });
}
