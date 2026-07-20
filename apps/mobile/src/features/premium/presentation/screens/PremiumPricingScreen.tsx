import { useEffect, useMemo, useState } from 'react';
import { ScrollView, View, Text, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import type { Href } from 'expo-router';
import { Screen, ScreenHeader } from '@design-system/components/ScreenHeader';
import { RequireAuth } from '@features/authentication/presentation/components/RequireAuth';
import { useTheme } from '@design-system/theme/ThemeContext';
import { fonts, typography, hairlineWidth, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { apiFetch } from '@core/api/api';
import { trackGrowthEvent } from '@core/config/useGrowthEvents';
import { showSafeError } from '@shared/utils/safeError';

type Plan = {
  id: string;
  name: string;
  monthlyUsd: number;
  yearlyUsd: number;
  audience: string;
};

export default function PremiumPricingScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [billingInterval, setBillingInterval] = useState<'month' | 'year'>('month');
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      try {
        const res = await apiFetch<{ plans: Plan[] }>('/monetization/plans', {}, false);
        setPlans(res.plans.filter((p) => p.id !== 'free'));
      } catch (e) {
        showSafeError(e);
      }
    })();
  }, []);

  const checkout = async (planId: string) => {
    setBusy(planId);
    try {
      await apiFetch('/billing/checkout-session', {
        method: 'POST',
        body: JSON.stringify({ plan: planId, interval: billingInterval }),
      });
      void trackGrowthEvent('premium_converted', {
        plan: planId,
        interval: billingInterval,
        mode: 'stub',
      });
    } catch (e) {
      showSafeError(e);
    } finally {
      setBusy(null);
    }
  };

  return (
    <RequireAuth>
      <Screen edges={['top', 'bottom']}>
        <ScreenHeader title="Planes" showBack backFallback={'/premium' as Href} />
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <Text style={styles.intro}>
            Precios en USD. Free nunca pierde Discover, Feed, Collab ni Chat. Sin pay-to-win.
          </Text>

          <View style={styles.toggle}>
            <Pressable
              style={[styles.toggleBtn, billingInterval === 'month' && styles.toggleOn]}
              onPress={() => setBillingInterval('month')}
            >
              <Text style={styles.toggleLabel}>Mensual</Text>
            </Pressable>
            <Pressable
              style={[styles.toggleBtn, billingInterval === 'year' && styles.toggleOn]}
              onPress={() => setBillingInterval('year')}
            >
              <Text style={styles.toggleLabel}>Anual (ΓêÆ2 meses)</Text>
            </Pressable>
          </View>

          {plans.map((p) => {
            const price = billingInterval === 'year' ? p.yearlyUsd : p.monthlyUsd;
            return (
              <View key={p.id} style={styles.card}>
                <Text style={styles.name}>{p.name}</Text>
                <Text style={styles.price}>
                  ${price}
                  <Text style={styles.per}> / {billingInterval === 'year' ? 'a├▒o' : 'mes'}</Text>
                </Text>
                <Text style={styles.audience}>{p.audience}</Text>
                <Pressable
                  style={styles.cta}
                  disabled={busy === p.id}
                  onPress={() => void checkout(p.id)}
                >
                  {busy === p.id ? (
                    <ActivityIndicator color={colors.bg.primary} />
                  ) : (
                    <Text style={styles.ctaLabel}>Activar (stub local)</Text>
                  )}
                </Pressable>
              </View>
            );
          })}
        </ScrollView>
      </Screen>
    </RequireAuth>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    scroll: {
      paddingHorizontal: layout.space.lg,
      paddingBottom: layout.space['2xl'],
      gap: layout.space.md,
    },
    intro: { ...typography.body, color: colors.text.secondary, lineHeight: 22 },
    toggle: { flexDirection: 'row', gap: layout.space.sm },
    toggleBtn: {
      flex: 1,
      paddingVertical: layout.space.sm,
      alignItems: 'center',
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      borderRadius: 8,
    },
    toggleOn: { borderColor: colors.text.primary },
    toggleLabel: { ...typography.caption, fontFamily: fonts.sansMedium, color: colors.text.primary },
    card: {
      paddingVertical: layout.space.lg,
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
      gap: layout.space.xs,
    },
    name: { ...typography.h3, fontFamily: fonts.sansSemiBold, color: colors.text.primary },
    price: { ...typography.h2, fontFamily: fonts.sansSemiBold, color: colors.text.primary },
    per: { ...typography.caption, color: colors.text.tertiary },
    audience: { ...typography.caption, color: colors.text.secondary, marginBottom: layout.space.sm },
    cta: {
      backgroundColor: colors.text.primary,
      paddingVertical: layout.space.sm,
      alignItems: 'center',
      borderRadius: 8,
    },
    ctaLabel: {
      ...typography.caption,
      fontFamily: fonts.sansSemiBold,
      color: colors.bg.primary,
    },
  });
}
