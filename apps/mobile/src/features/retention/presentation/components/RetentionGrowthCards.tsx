import React, { useEffect, useMemo, useRef } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import type { GrowthDigest, GrowthProgress } from '@creaap/types';
import { useTheme } from '@design-system/theme/ThemeContext';
import { trackGrowthEvent } from '@core/config/useGrowthEvents';
import { createDigestStyles, createProgressStyles } from './retentionPanelStyles';

export function GrowthProgressCard({ progress }: { progress: GrowthProgress }) {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createProgressStyles(colors), [colors]);
  const tracked = useRef(false);
  const next = progress.signals.find((s) => !s.complete);

  useEffect(() => {
    if (tracked.current) return;
    tracked.current = true;
    void trackGrowthEvent('profile_progress_viewed', { score: progress.score });
  }, [progress.score]);

  return (
    <View style={styles.wrap} accessibilityLabel={progress.headline}>
      <Text style={styles.kicker}>Presencia profesional</Text>
      <Text style={styles.headline}>{progress.headline}</Text>
      <View style={styles.barTrack}>
        <View style={[styles.barFill, { width: `${Math.min(100, progress.score)}%` }]} />
      </View>
      <Text style={styles.score}>{progress.score}% de señales clave</Text>
      {next?.route ? (
        <Pressable
          onPress={() => router.push(next.route as Href)}
          accessibilityRole="button"
          style={styles.cta}
        >
          <Text style={styles.ctaLabel}>{next.label}</Text>
          <Text style={styles.ctaDetail} numberOfLines={2}>
            {next.detail}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function GrowthDigestCard({ digest }: { digest: GrowthDigest }) {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createDigestStyles(colors), [colors]);
  const tracked = useRef(false);

  useEffect(() => {
    if (tracked.current) return;
    tracked.current = true;
    void trackGrowthEvent('digest_opened', { periodKey: digest.periodKey });
  }, [digest.periodKey]);

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{digest.title}</Text>
      {digest.lines.map((line) => (
        <Text key={line} style={styles.line}>
          {line}
        </Text>
      ))}
      {digest.cta ? (
        <Pressable
          style={styles.cta}
          onPress={() => {
            void trackGrowthEvent('digest_cta_clicked', { route: digest.cta?.route });
            router.push(digest.cta!.route as Href);
          }}
          accessibilityRole="button"
        >
          <Text style={styles.ctaLabel}>{digest.cta.label}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
