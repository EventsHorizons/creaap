import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, radius, fonts, hairlineWidth } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { AppIcon } from '@/components/ui/Icon';

interface DiscoverSwipeHintProps {
  onDismiss: () => void;
}

export function DiscoverSwipeHint({ onDismiss }: DiscoverSwipeHintProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <Pressable style={styles.wrap} onPress={onDismiss} accessibilityRole="button">
      <View style={styles.card}>
        <Text style={styles.title}>Cómo funciona Inicio</Text>
        <View style={styles.row}>
          <AppIcon name="arrow-left" size={16} color={colors.text.secondary} />
          <Text style={styles.line}>Izquierda — te inspira su estilo</Text>
        </View>
        <View style={styles.row}>
          <AppIcon name="arrow-right" size={16} color={colors.text.secondary} />
          <Text style={styles.line}>Derecha — conectar (match rápido)</Text>
        </View>
        <View style={styles.row}>
          <AppIcon name="bookmark" size={14} color={colors.text.secondary} />
          <Text style={styles.line}>Iconos — seguir, guardar, colaborar o compartir</Text>
        </View>
        <Text style={styles.dismiss}>Entendido</Text>
      </View>
    </Pressable>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      position: 'absolute',
      left: spacing.lg,
      right: spacing.lg,
      bottom: spacing['2xl'],
      zIndex: 20,
    },
    card: {
      padding: spacing.lg,
      borderRadius: radius.xl,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      gap: spacing.sm,
      shadowColor: '#000',
      shadowOpacity: 0.12,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 4 },
      elevation: 4,
    },
    title: {
      ...typography.bodyMedium,
      fontFamily: fonts.semiBold,
      color: colors.text.primary,
      marginBottom: spacing.xs,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    line: {
      ...typography.body,
      fontSize: 14,
      color: colors.text.secondary,
      flex: 1,
    },
    dismiss: {
      ...typography.caption,
      fontFamily: fonts.medium,
      color: colors.text.primary,
      textAlign: 'center',
      marginTop: spacing.sm,
    },
  });
}
