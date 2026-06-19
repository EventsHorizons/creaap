import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { AppIcon } from '@/components/ui/Icon';
import { useTheme } from '@/theme/ThemeContext';

type VerifiedBadgeProps = {
  /** Email confirmado — check azul estilo Tinder */
  account?: boolean;
  /** Verificación de creador (admin) */
  creator?: boolean;
  size?: number;
};

/** Insignia de confianza junto al nombre. */
export function VerifiedBadge({ account = false, creator = false, size = 16 }: VerifiedBadgeProps) {
  const { colors, theme } = useTheme();
  const styles = useMemo(() => createStyles(size), [size]);

  if (!account && !creator) return null;

  const bg = account ? theme.interactiveGradient[1] : colors.text.primary;

  return (
    <View style={[styles.wrap, { backgroundColor: bg }]}>
      <AppIcon name="check" size={size - 6} color="#FFFFFF" />
    </View>
  );
}

function createStyles(size: number) {
  return StyleSheet.create({
    wrap: {
      width: size,
      height: size,
      borderRadius: size / 2,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 1,
    },
  });
}
