import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, fonts, hairlineWidth, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { AppIcon, TabIcons } from '@design-system/icons';
import { VerifiedBadge } from '@design-system/components/VerifiedBadge';
import { ProfileReputationChip } from './ProfileReputationChip';
import type { ReputationTier } from '@creaap/types';

const AVATAR = 96;

export interface ProfileIdentityHeaderProps {
  displayName: string;
  username: string;
  avatarUrl?: string | null;
  primaryDiscipline?: string;
  location?: string | null;
  isVerified: boolean;
  /** Email confirmado — badge azul estilo Tinder */
  accountVerified?: boolean;
  reputationScore: number;
  reputationTier: ReputationTier;
  openToCollaborate?: boolean;
}

export function ProfileIdentityHeader({
  displayName,
  username,
  avatarUrl,
  primaryDiscipline,
  location,
  isVerified,
  accountVerified = false,
  reputationScore,
  reputationTier,
  openToCollaborate,
}: ProfileIdentityHeaderProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const metaParts = [primaryDiscipline ?? 'Creativo', location].filter(Boolean);

  return (
    <View style={styles.wrap}>
      <View style={styles.avatarShell}>
        {avatarUrl ? (
          <Image source={{ uri: avatarUrl }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarFallback]}>
            <AppIcon name={TabIcons.profile} size={32} color={colors.text.tertiary} />
          </View>
        )}
      </View>

      <View style={styles.textCol}>
        <View style={styles.nameRow}>
          <Text style={styles.displayName} numberOfLines={2}>
            {displayName}
          </Text>
          {accountVerified ? <VerifiedBadge account size={16} /> : null}
          {isVerified ? <VerifiedBadge creator size={16} /> : null}
        </View>

        <Text style={styles.handle} numberOfLines={1}>
          @{username}
        </Text>

        {metaParts.length > 0 ? (
          <Text style={styles.meta} numberOfLines={1}>
            {metaParts.join(' · ')}
          </Text>
        ) : null}

        <View style={styles.badgesRow}>
          <ProfileReputationChip score={reputationScore} tier={reputationTier} />
          {openToCollaborate ? (
            <View style={styles.collabBadge}>
              <Text style={styles.collabText}>Colabora</Text>
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
}

export const PROFILE_AVATAR_OVERLAP = AVATAR / 2;

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      alignItems: 'center',
      marginTop: -PROFILE_AVATAR_OVERLAP,
      paddingHorizontal: layout.space.lg,
      zIndex: 3,
    },
    avatarShell: {
      width: AVATAR + 4,
      height: AVATAR + 4,
      borderRadius: (AVATAR + 4) / 2,
      backgroundColor: colors.bg.primary,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 3,
      borderColor: colors.bg.primary,
    },
    avatar: {
      width: AVATAR,
      height: AVATAR,
      borderRadius: AVATAR / 2,
      backgroundColor: colors.border.subtle,
    },
    avatarFallback: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    textCol: {
      width: '100%',
      alignItems: 'center',
      marginTop: layout.space.md,
      gap: 4,
    },
    nameRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4,
      maxWidth: '100%',
    },
    displayName: {
      ...typography.title,
      fontSize: 24,
      lineHeight: 28,
      letterSpacing: -0.65,
      color: colors.text.primary,
      textAlign: 'center',
      flexShrink: 1,
    },
    handle: {
      ...typography.mono,
      fontSize: 12,
      color: colors.text.muted,
      textAlign: 'center',
    },
    meta: {
      ...typography.bodyMedium,
      fontSize: 13,
      color: colors.text.secondary,
      textAlign: 'center',
    },
    badgesRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'center',
      gap: layout.space.sm,
      marginTop: layout.space.xs,
    },
    collabBadge: {
      paddingHorizontal: layout.space.sm,
      paddingVertical: 4,
      borderRadius: 999,
      backgroundColor: colors.bg.secondary,
      borderWidth: hairlineWidth,
      borderColor: colors.border.strong,
    },
    collabText: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      fontSize: 11,
      color: colors.text.primary,
    },
  });
}

