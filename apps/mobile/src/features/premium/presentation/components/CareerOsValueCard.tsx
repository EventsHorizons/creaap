import { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { useTheme } from '@design-system/theme/ThemeContext';
import { fonts, typography, hairlineWidth, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { apiFetch } from '@core/api/api';
import { trackGrowthEvent } from '@core/config/useGrowthEvents';

type PlanRow = { id: string; name: string; monthlyUsd: number };

/**
 * Visible business proposition on Feed home — not flag-gated.
 * Makes the Creative Professional OS value obvious after login.
 */
export function CareerOsValueCard() {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [proPrice, setProPrice] = useState(12);

  useEffect(() => {
    void trackGrowthEvent('premium_visited', { surface: 'feed_career_card' });
    void (async () => {
      try {
        const res = await apiFetch<{ plans: PlanRow[] }>('/monetization/plans', {}, false);
        const pro = res.plans.find((p) => p.id === 'pro');
        if (pro) setProPrice(pro.monthlyUsd);
      } catch {
        // keep default
      }
    })();
  }, []);

  return (
    <View style={styles.wrap} accessibilityLabel="Creaap Professional OS">
      <Text style={styles.kicker}>Creative Professional OS</Text>
      <Text style={styles.title}>Construye carrera, no solo contenido</Text>
      <Text style={styles.body}>
        Descubre talento por intención, colabora con crédito verificable y mide tu crecimiento
        profesional. Free es completo; Pro acelera con analytics.
      </Text>

      <View style={styles.pillRow}>
        <View style={styles.pill}>
          <Text style={styles.pillText}>Creative DNA</Text>
        </View>
        <View style={styles.pill}>
          <Text style={styles.pillText}>StoryGraph</Text>
        </View>
        <View style={styles.pill}>
          <Text style={styles.pillText}>Trust Layer</Text>
        </View>
      </View>

      <View style={styles.priceRow}>
        <Text style={styles.price}>
          Pro desde ${proPrice}
          <Text style={styles.priceUnit}>/mes</Text>
        </Text>
        <Text style={styles.priceHint}>Studio $29 · Business $79 · Free $0</Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          style={styles.primary}
          onPress={() => router.push('/premium' as Href)}
          accessibilityRole="button"
        >
          <Text style={styles.primaryLabel}>Ver Creaap Pro</Text>
        </Pressable>
        <Pressable
          style={styles.secondary}
          onPress={() => router.push('/(onboarding)/intent' as Href)}
          accessibilityRole="button"
        >
          <Text style={styles.secondaryLabel}>Calibrar DNA</Text>
        </Pressable>
      </View>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      marginHorizontal: layout.space.lg,
      marginBottom: layout.space.lg,
      padding: layout.space.lg,
      borderRadius: 14,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      backgroundColor: colors.bg.elevated,
      gap: layout.space.sm,
    },
    kicker: {
      ...typography.caption,
      fontFamily: fonts.mono,
      color: colors.text.tertiary,
      textTransform: 'uppercase',
      letterSpacing: 0.7,
    },
    title: {
      ...typography.h3,
      fontFamily: fonts.sansSemiBold,
      color: colors.text.primary,
    },
    body: {
      ...typography.body,
      color: colors.text.secondary,
      lineHeight: 21,
      marginBottom: layout.space.xs,
    },
    pillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: layout.space.xs },
    pill: {
      paddingHorizontal: layout.space.sm,
      paddingVertical: 4,
      borderRadius: 999,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    pillText: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.primary,
    },
    priceRow: { marginTop: layout.space.sm, gap: 2 },
    price: {
      ...typography.h3,
      fontFamily: fonts.sansSemiBold,
      color: colors.text.primary,
    },
    priceUnit: {
      ...typography.caption,
      color: colors.text.tertiary,
    },
    priceHint: { ...typography.caption, color: colors.text.tertiary },
    actions: { flexDirection: 'row', gap: layout.space.sm, marginTop: layout.space.md },
    primary: {
      flex: 1,
      backgroundColor: colors.text.primary,
      paddingVertical: layout.space.sm + 2,
      borderRadius: 10,
      alignItems: 'center',
    },
    primaryLabel: {
      ...typography.caption,
      fontFamily: fonts.sansSemiBold,
      color: colors.bg.primary,
    },
    secondary: {
      flex: 1,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      paddingVertical: layout.space.sm + 2,
      borderRadius: 10,
      alignItems: 'center',
    },
    secondaryLabel: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.primary,
    },
  });
}
