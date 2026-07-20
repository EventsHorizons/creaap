import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Image, ImageSourcePropType } from 'react-native';
import { layout, typography, fonts } from '@design-system/theme';
import { useTheme } from '@design-system/theme/ThemeContext';
import type { ColorPalette } from '@design-system/theme/palettes';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

const SIZES: Record<AvatarSize, number> = {
  sm: 32,
  md: 40,
  lg: 48,
  xl: 64,
};

export interface AvatarProps {
  source?: ImageSourcePropType;
  name?: string;
  size?: AvatarSize;
  /** Show online / active ring */
  active?: boolean;
}

function initialsFrom(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function Avatar({ source, name = '', size = 'md', active }: AvatarProps) {
  const { colors, theme } = useTheme();
  const dimension = SIZES[size];
  const styles = useMemo(() => createStyles(colors, theme.amethyst, dimension), [colors, theme.amethyst, dimension]);
  const label = initialsFrom(name);

  return (
    <View
      style={[styles.wrap, active && styles.activeRing]}
      accessibilityLabel={name ? `Avatar de ${name}` : 'Avatar'}
    >
      {source ? (
        <Image source={source} style={styles.image} accessibilityIgnoresInvertColors />
      ) : (
        <View style={styles.fallback}>
          <Text style={styles.initials}>{label}</Text>
        </View>
      )}
    </View>
  );
}

function createStyles(colors: ColorPalette, accent: string, size: number) {
  return StyleSheet.create({
    wrap: {
      width: size,
      height: size,
      borderRadius: size / 2,
      overflow: 'hidden',
    },
    activeRing: {
      borderWidth: 2,
      borderColor: accent,
    },
    image: {
      width: size,
      height: size,
    },
    fallback: {
      width: size,
      height: size,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.bg.secondary,
    },
    initials: {
      ...typography.caption,
      fontFamily: fonts.sansSemiBold,
      color: colors.text.primary,
    },
  });
}
