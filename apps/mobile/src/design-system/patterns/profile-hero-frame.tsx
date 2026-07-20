import React, { useMemo } from 'react';
import { View, StyleSheet, Image, StyleSheet as RNStyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@design-system/theme/ThemeContext';
import { hairlineWidth, layout } from '@design-system/theme';
import { pointerEventsNone } from '@design-system/theme/pointer-events';
import type { ColorPalette } from '@design-system/theme/palettes';
import { mediaFadeGradient, mediaOverlay } from './overlay-tokens';

export interface ProfileHeroFrameProps {
  coverUri?: string | null;
  topInset: number;
  toolbar: React.ReactNode;
  height?: number;
}

/** Cover hero with gradient overlay and floating toolbar slot */
export function ProfileHeroFrame({
  coverUri,
  topInset,
  toolbar,
  height = 248,
}: ProfileHeroFrameProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors, height), [colors, height]);

  return (
    <View style={styles.wrap}>
      {coverUri ? (
        <Image source={{ uri: coverUri }} style={styles.media} resizeMode="cover" />
      ) : (
        <View style={[styles.media, styles.fallback]} />
      )}

      <LinearGradient
        colors={[...mediaFadeGradient.profileHero]}
        locations={[...mediaFadeGradient.profileHeroLocations]}
        style={[RNStyleSheet.absoluteFill, pointerEventsNone]}
      />

      <View style={[styles.topBar, { paddingTop: topInset + layout.space.sm }]}>{toolbar}</View>
    </View>
  );
}

export function profileHeroControlStyle() {
  return {
    backgroundColor: mediaOverlay.heroControlBg,
    borderWidth: hairlineWidth,
    borderColor: mediaOverlay.heroControlBorder,
  } as const;
}

export const profileHeroIconColor = mediaOverlay.textPrimary;

function createStyles(colors: ColorPalette, height: number) {
  return StyleSheet.create({
    wrap: {
      height,
      backgroundColor: colors.bg.secondary,
      overflow: 'hidden',
    },
    media: {
      width: '100%',
      height: '100%',
    },
    fallback: {
      backgroundColor: colors.border.subtle,
    },
    topBar: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: layout.space.lg,
      zIndex: 2,
    },
  });
}
