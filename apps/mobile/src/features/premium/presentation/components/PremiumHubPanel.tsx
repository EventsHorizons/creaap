import { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { useTheme } from '@design-system/theme/ThemeContext';
import { fonts, typography, hairlineWidth, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { apiFetch } from '@core/api/api';
import { trackGrowthEvent } from '@core/config/useGrowthEvents';
import { isSceluFeatureEnabled } from '@core/config/features';
import { PremiumPaywallSheet } from './PremiumPaywallSheet';

type PlanMe = {
  plan: string;
  entitlements: string[];
  deferredEntitlements: string[];
};

type PlanPublic = {
  id: string;
  name: string;
  monthlyUsd: number;
  yearlyUsd: number;
  audience: string;
};

type AnalyticsMe = {
  enabled: boolean;
  preview?: boolean;
  metrics?: {
    windowDays: number;
    profileVisits30d: number;
    saves30d: number;
    collabRequests30d: number;
    posts30d: number;
  };
  upgradeHint?: string | null;
};

export function PremiumHubPanel() {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [me, setMe] = useState<PlanMe | null>(null);
  const [plans, setPlans] = useState<PlanPublic[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsMe | null>(null);
  const [loading, setLoading] = useState(true);
  const [paywall, setPaywall] = useState(false);
  const analyticsFlag = isSceluFeatureEnabled('premiumAnalytics');

  useEffect(() => {
    void trackGrowthEvent('premium_visited', { surface: 'hub' });
    let cancelled = false;
    (async () => {
      try {
        const [plan, stats, catalog] = await Promise.all([
          apiFetch<PlanMe>('/monetization/me').catch(() => null),
          apiFetch<AnalyticsMe>('/premium-analytics/me').catch(() => null),
          apiFetch<{ plans: PlanPublic[] }>('/monetization/plans', {}, false),
        ]);
        if (!cancelled) {
          setMe(plan);
          setAnalytics(stats);
          setPlans(catalog.plans ?? []);
        }
      } catch {
        if (!cancelled) setMe({ plan: 'free', entitlements: ['core.nsm'], deferredEntitlements: [] });
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.text.secondary} />
      </View>
    );
  }

  const plan = me?.plan ?? 'free';
  const m = analytics?.metrics;

  return (
    <View style={styles.wrap}>
      <Text style={styles.kicker}>Creative Professional OS</Text>
      <Text style={styles.title}>Tu plan: {plan}</Text>
      <Text style={styles.body}>
        Creaap no vende likes. Vende herramientas para descubrir talento, colaborar con crédito
        verificable y medir tu carrera. Free permanece completo.
      </Text>

      <View style={styles.valueList}>
        {[
          'Creative DNA — matching por intención',
          'StoryGraph — crédito de colaboración',
          'Analytics Studio — señales de carrera',
          'Ads solo en Free, etiquetados «Patrocinado»',
        ].map((line) => (
          <Text key={line} style={styles.valueItem}>
            · {line}
          </Text>
        ))}
      </View>

      {plans.length > 0 ? (
        <View style={styles.plans}>
          <Text style={styles.section}>Planes (USD)</Text>
          {plans.map((p) => (
            <Pressable
              key={p.id}
              style={styles.planRow}
              onPress={() => router.push('/premium/pricing' as Href)}
            >
              <Text style={styles.planName}>{p.name}</Text>
              <Text style={styles.planPrice}>
                {p.monthlyUsd === 0 ? 'Gratis' : `$${p.monthlyUsd}/mes`}
              </Text>
            </Pressable>
          ))}
        </View>
      ) : null}

      {analyticsFlag && m ? (
        <View style={styles.analytics}>
          <Text style={styles.section}>
            Analytics Studio {analytics?.preview ? '(preview 7d)' : ''}
          </Text>
          <View style={styles.metrics}>
            <Metric label="Señales" value={String(m.profileVisits30d)} />
            <Metric label="Saves" value={String(m.saves30d)} />
            <Metric label="Collabs" value={String(m.collabRequests30d)} />
            <Metric label="Posts" value={String(m.posts30d)} />
          </View>
        </View>
      ) : (
        <Text style={styles.muted}>{analytics?.upgradeHint ?? 'Activa analytics o pasa a Pro.'}</Text>
      )}

      {plan === 'free' ? (
        <Pressable style={styles.cta} onPress={() => setPaywall(true)} accessibilityRole="button">
          <Text style={styles.ctaLabel}>Activar Pro (stub local)</Text>
        </Pressable>
      ) : null}

      <Pressable onPress={() => router.push('/premium/pricing' as Href)}>
        <Text style={styles.link}>Comparar planes →</Text>
      </Pressable>

      <PremiumPaywallSheet
        visible={paywall}
        onClose={() => setPaywall(false)}
        onViewPlans={() => {
          setPaywall(false);
          router.push('/premium/pricing' as Href);
        }}
      />
    </View>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, minWidth: '40%', gap: 2 }}>
      <Text style={{ ...typography.caption, color: colors.text.tertiary }}>{label}</Text>
      <Text style={{ ...typography.h3, fontFamily: fonts.sansSemiBold, color: colors.text.primary }}>
        {value}
      </Text>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: { gap: layout.space.md, paddingBottom: layout.space['2xl'] },
    center: { padding: layout.space.xl, alignItems: 'center' },
    kicker: {
      ...typography.caption,
      fontFamily: fonts.mono,
      color: colors.text.tertiary,
      textTransform: 'uppercase',
    },
    title: {
      ...typography.h2,
      fontFamily: fonts.sansSemiBold,
      color: colors.text.primary,
    },
    body: { ...typography.body, color: colors.text.secondary, lineHeight: 22 },
    valueList: { gap: 4 },
    valueItem: { ...typography.caption, color: colors.text.secondary, lineHeight: 18 },
    plans: { gap: 0 },
    section: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.secondary,
      marginBottom: layout.space.sm,
    },
    planRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: layout.space.sm,
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
    },
    planName: { ...typography.body, fontFamily: fonts.sansMedium, color: colors.text.primary },
    planPrice: { ...typography.caption, color: colors.text.secondary },
    analytics: { marginTop: layout.space.sm },
    metrics: { flexDirection: 'row', flexWrap: 'wrap', gap: layout.space.md },
    muted: { ...typography.caption, color: colors.text.tertiary },
    cta: {
      marginTop: layout.space.sm,
      backgroundColor: colors.text.primary,
      paddingVertical: layout.space.md,
      alignItems: 'center',
      borderRadius: 10,
    },
    ctaLabel: {
      ...typography.body,
      fontFamily: fonts.sansSemiBold,
      color: colors.bg.primary,
    },
    link: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.primary,
      textAlign: 'center',
    },
  });
}
