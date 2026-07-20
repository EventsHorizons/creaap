import { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { useTheme } from '@design-system/theme/ThemeContext';
import { fonts, typography, hairlineWidth, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';

/** Always-visible career CTA on own profile — business proposition. */
export function ProfileCareerOsBlock() {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.wrap}>
      <Text style={styles.kicker}>Carrera profesional</Text>
      <Text style={styles.title}>Analytics, crédito y oportunidades</Text>
      <Text style={styles.body}>
        Mide visitas y colaboraciones, muestra tu Creative DNA y escala con Pro sin comprar
        reputación.
      </Text>
      <View style={styles.row}>
        <Pressable
          style={styles.btn}
          onPress={() => router.push('/premium' as Href)}
          accessibilityRole="button"
        >
          <Text style={styles.btnLabel}>Creaap Pro</Text>
        </Pressable>
        <Pressable
          style={styles.btnGhost}
          onPress={() => router.push('/(onboarding)/intent' as Href)}
          accessibilityRole="button"
        >
          <Text style={styles.btnGhostLabel}>Creative DNA</Text>
        </Pressable>
      </View>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      marginHorizontal: layout.space.lg,
      marginTop: layout.space.md,
      padding: layout.space.md,
      borderRadius: layout.radius.md,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      backgroundColor: colors.bg.elevated,
      gap: layout.space.xs,
    },
    kicker: {
      ...typography.caption,
      fontFamily: fonts.mono,
      color: colors.text.tertiary,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    title: {
      fontFamily: fonts.sansSemiBold,
      fontSize: 16,
      color: colors.text.primary,
    },
    body: {
      ...typography.caption,
      color: colors.text.secondary,
      lineHeight: 18,
      marginBottom: layout.space.sm,
    },
    row: { flexDirection: 'row', gap: layout.space.sm },
    btn: {
      flex: 1,
      backgroundColor: colors.text.primary,
      paddingVertical: layout.space.sm,
      borderRadius: 8,
      alignItems: 'center',
    },
    btnLabel: {
      ...typography.caption,
      fontFamily: fonts.sansSemiBold,
      color: colors.bg.primary,
    },
    btnGhost: {
      flex: 1,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      paddingVertical: layout.space.sm,
      borderRadius: 8,
      alignItems: 'center',
    },
    btnGhostLabel: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.primary,
    },
  });
}
