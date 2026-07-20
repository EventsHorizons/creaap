import { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable, Modal } from 'react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import { fonts, typography, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';

type Props = {
  visible: boolean;
  onClose: () => void;
  onViewPlans: () => void;
};

/**
 * Soft paywall — never blocks Discover/Feed/Collab/Chat.
 * Explains Pro value (tools) without dark patterns.
 */
export function PremiumPaywallSheet({ visible, onClose, onViewPlans }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <Pressable
          style={StyleSheet.absoluteFillObject}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Cerrar"
        />
        <View style={styles.sheet}>
          <Text style={styles.kicker}>Creaap Pro</Text>
          <Text style={styles.title}>Herramientas para tu carrera creativa</Text>
          <Text style={styles.body}>
            Analytics Studio, insights de portfolio y priorización profesional. La versión gratuita
            sigue completa: descubrir, colaborar y publicar no se bloquean.
          </Text>
          <Pressable style={styles.primary} onPress={onViewPlans} accessibilityRole="button">
            <Text style={styles.primaryLabel}>Ver planes</Text>
          </Pressable>
          <Pressable onPress={onClose} accessibilityRole="button">
            <Text style={styles.secondary}>Seguir con Free</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    backdrop: {
      flex: 1,
      backgroundColor: colors.bg.overlay,
      justifyContent: 'flex-end',
    },
    sheet: {
      backgroundColor: colors.bg.primary,
      padding: layout.space.xl,
      gap: layout.space.sm,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
    },
    kicker: {
      ...typography.caption,
      fontFamily: fonts.mono,
      color: colors.text.tertiary,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    title: {
      ...typography.h2,
      fontFamily: fonts.sansSemiBold,
      color: colors.text.primary,
    },
    body: {
      ...typography.body,
      color: colors.text.secondary,
      lineHeight: 22,
      marginBottom: layout.space.md,
    },
    primary: {
      backgroundColor: colors.text.primary,
      paddingVertical: layout.space.md,
      alignItems: 'center',
      borderRadius: 10,
    },
    primaryLabel: {
      ...typography.body,
      fontFamily: fonts.sansSemiBold,
      color: colors.bg.primary,
    },
    secondary: {
      ...typography.caption,
      color: colors.text.secondary,
      textAlign: 'center',
      paddingVertical: layout.space.md,
    },
  });
}
