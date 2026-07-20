import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Image, Pressable, Platform } from 'react-native';
import { fonts, layout } from '@design-system/theme';
import { mediaOverlay } from './overlay-tokens';

const WEB_IDENTITY_ATTRS = { 'data-creaap-card-identity': 'true' } as Record<string, string>;

export interface DiscoverIdentityBlockProps {
  displayName: string;
  discipline: string;
  bio?: string | null;
  avatarUrl?: string | null;
  onPress: () => void;
  children?: React.ReactNode;
}

/** Identity overlay block for Discover swipe cards */
export function DiscoverIdentityBlock({
  displayName,
  discipline,
  bio,
  avatarUrl,
  onPress,
  children,
}: DiscoverIdentityBlockProps) {
  const styles = useMemo(() => createStyles(), []);

  return (
    <Pressable
      style={styles.block}
      onPress={onPress}
      accessibilityRole="button"
      {...(Platform.OS === 'web' ? WEB_IDENTITY_ATTRS : {})}
      accessibilityLabel={`Ver perfil de ${displayName}`}
    >
      <View style={styles.row}>
        {avatarUrl ? (
          <Image source={{ uri: avatarUrl }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarFallback]} />
        )}
        <View style={styles.textCol}>
          <Text style={styles.name} numberOfLines={1}>
            {displayName}
          </Text>
          <Text style={styles.discipline} numberOfLines={1}>
            {discipline}
          </Text>
        </View>
      </View>

      {bio ? (
        <Text style={styles.bio} numberOfLines={3}>
          {bio}
        </Text>
      ) : null}

      {children}
    </Pressable>
  );
}

function createStyles() {
  return StyleSheet.create({
    block: {
      flex: 1,
      gap: layout.space.sm,
      paddingBottom: 2,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.sm,
    },
    avatar: {
      width: 36,
      height: 36,
      borderRadius: layout.radius.sm,
      backgroundColor: mediaOverlay.avatarBg,
    },
    avatarFallback: {
      borderWidth: 1,
      borderColor: mediaOverlay.avatarBorder,
    },
    textCol: {
      flex: 1,
      gap: 2,
    },
    name: {
      fontFamily: fonts.sansSemiBold,
      fontSize: 20,
      lineHeight: 24,
      letterSpacing: -0.45,
      color: mediaOverlay.textPrimary,
    },
    discipline: {
      fontFamily: fonts.monoMedium,
      fontSize: 11,
      lineHeight: 14,
      letterSpacing: 0.45,
      color: mediaOverlay.textSecondary,
      textTransform: 'lowercase',
    },
    bio: {
      fontFamily: fonts.sansRegular,
      fontSize: 13,
      lineHeight: 19,
      letterSpacing: -0.05,
      color: mediaOverlay.textMuted,
    },
  });
}
