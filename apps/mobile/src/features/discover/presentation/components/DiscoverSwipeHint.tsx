import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import { layout, typography, fonts, hairlineWidth } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { Icon } from '@design-system/icons';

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
          <Icon action="pass" size={16} color={colors.text.secondary} />
          <Text style={styles.line}>Izquierda — pasar</Text>
        </View>
        <View style={styles.row}>
          <Icon name="arrow-right" size={16} color={colors.text.secondary} />
          <Text style={styles.line}>Derecha — me interesa (match si es mutuo)</Text>
        </View>
        <View style={styles.row}>
          <Icon action="like" size={14} color={colors.text.secondary} />
          <Text style={styles.line}>Corazón — me gusta su publicación</Text>
        </View>
        <View style={styles.row}>
          <Icon action="profile" size={14} color={colors.text.secondary} />
          <Text style={styles.line}>Toca el perfil para seguir o colaborar</Text>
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
      left: layout.space.lg,
      right: layout.space.lg,
      bottom: layout.space['2xl'],
      zIndex: 20,
    },
    card: {
      padding: layout.space.lg,
      borderRadius: layout.radius.md,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      gap: layout.space.sm,
    },
    title: {
      ...typography.bodyMedium,
      fontFamily: fonts.sansSemiBold,
      color: colors.text.primary,
      marginBottom: layout.space.xs,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.sm,
    },
    line: {
      ...typography.body,
      fontSize: 14,
      color: colors.text.secondary,
      flex: 1,
    },
    dismiss: {
      ...typography.label,
      color: colors.text.muted,
      marginTop: layout.space.sm,
      textAlign: 'center',
    },
  });
}
