import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { Icon } from '@design-system/icons';
import { useTheme } from '@design-system/theme/ThemeContext';

type VerifiedBadgeProps = {
  /** Email confirmado */
  account?: boolean;
  /** Verificación de creador (admin) */
  creator?: boolean;
  size?: number;
};

/** Insignia de confianza — action `verified` (nunca toast de éxito). */
export function VerifiedBadge({ account = false, creator = false, size = 16 }: VerifiedBadgeProps) {
  const { colors, theme } = useTheme();
  const styles = useMemo(() => createStyles(size), [size]);

  if (!account && !creator) return null;

  const bg = account ? theme.interactiveGradient[1] : colors.text.primary;

  return (
    <View style={[styles.wrap, { backgroundColor: bg }]} accessibilityLabel="Perfil verificado">
      <Icon action="verified" size={size - 6} color={colors.text.inverse} />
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
