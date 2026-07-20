import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { useTheme } from '@design-system/theme/ThemeContext';
import { layout, fonts, hairlineWidth } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { Icon } from '@design-system/icons';
import { isSceluFeatureEnabled } from '@core/config/features';
import { useCreativeIdentity } from '@features/creative-dna/infrastructure/queries/useCreativeIdentity';

/**
 * Resumen CreativeDNA en perfil propio — solo si `creativeIntentPanel`.
 * No muestra ASI (badge aparte / discoverAsiBadge).
 */
export function ProfileCreativeDnaPanel() {
  const enabled = isSceluFeatureEnabled('creativeIntentPanel');
  const canCalibrate = isSceluFeatureEnabled('extendedOnboardingIntent');
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { data, isLoading, isError, refetch } = useCreativeIdentity(enabled);

  if (!enabled) return null;

  const summary = data?.summary ?? data?.dna?.summary ?? null;
  const role = data?.dna?.industryRole;
  const discipline = data?.dna?.primaryDiscipline;
  const meta = [discipline, role].filter(Boolean).join(' · ');

  return (
    <View
      style={styles.wrap}
      accessibilityLabel={summary ? `Creative DNA: ${summary}` : 'Creative DNA'}
    >
      <View style={styles.header}>
        <Icon name="sparkles" size={14} color={colors.text.secondary} />
        <Text style={styles.title}>Creative DNA</Text>
      </View>

      {isLoading ? (
        <ActivityIndicator size="small" color={colors.text.secondary} style={styles.loader} />
      ) : isError ? (
        <Pressable onPress={() => void refetch()} accessibilityRole="button">
          <Text style={styles.bodyMuted}>No pudimos cargar tu identidad. Toca para reintentar.</Text>
        </Pressable>
      ) : summary ? (
        <>
          {meta ? <Text style={styles.meta}>{meta}</Text> : null}
          <Text style={styles.body}>{summary}</Text>
        </>
      ) : (
        <Text style={styles.bodyMuted}>
          Aún no calibraste tu Creative DNA. Afínalo para mejorar Discover y el feed.
        </Text>
      )}

      {canCalibrate ? (
        <Pressable
          style={styles.cta}
          onPress={() => router.push('/(onboarding)/intent' as Href)}
          accessibilityRole="button"
          accessibilityLabel="Calibrar Creative DNA"
        >
          <Text style={styles.ctaLabel}>{summary ? 'Recalibrar' : 'Calibrar ahora'}</Text>
        </Pressable>
      ) : null}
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
      gap: layout.space.sm,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.xs,
    },
    title: {
      fontFamily: fonts.sansMedium,
      fontSize: 12,
      letterSpacing: 0.2,
      color: colors.text.secondary,
      textTransform: 'uppercase',
    },
    meta: {
      fontFamily: fonts.sansRegular,
      fontSize: 12,
      color: colors.text.muted,
    },
    body: {
      fontFamily: fonts.sansRegular,
      fontSize: 14,
      lineHeight: 20,
      color: colors.text.primary,
    },
    bodyMuted: {
      fontFamily: fonts.sansRegular,
      fontSize: 13,
      lineHeight: 18,
      color: colors.text.secondary,
    },
    loader: { alignSelf: 'flex-start', marginVertical: layout.space.xs },
    cta: {
      alignSelf: 'flex-start',
      marginTop: layout.space.xs,
      paddingVertical: layout.space.xs,
    },
    ctaLabel: {
      fontFamily: fonts.sansMedium,
      fontSize: 13,
      color: colors.text.primary,
      textDecorationLine: 'underline',
    },
  });
}
