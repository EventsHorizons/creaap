import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import type { ProfileStats } from '@creaap/types';
import { useTheme } from '@design-system/theme/ThemeContext';
import { layout, typography, fonts, hairlineWidth } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { formatCount } from './constants';

export type SocialMetricKey = 'followers' | 'following' | 'saved' | 'collaborations';

const METRICS: {
  key: SocialMetricKey;
  statKey: keyof ProfileStats;
  label: string;
}[] = [
  { key: 'followers', statKey: 'followers', label: 'Seguidores' },
  { key: 'following', statKey: 'following', label: 'Seguidos' },
  { key: 'saved', statKey: 'saved', label: 'Guardados' },
  { key: 'collaborations', statKey: 'collaborations', label: 'Colabs' },
];

interface ProfileSocialMetricsProps {
  stats: ProfileStats;
  onPressMetric?: (key: SocialMetricKey) => void;
}

export function ProfileSocialMetrics({ stats, onPressMetric }: ProfileSocialMetricsProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.wrap}>
      {METRICS.map((metric, index) => (
        <React.Fragment key={metric.key}>
          {index > 0 ? <View style={styles.divider} /> : null}
          <Pressable
            onPress={() => onPressMetric?.(metric.key)}
            style={({ pressed }) => [styles.item, pressed && styles.itemPressed]}
            accessibilityRole="button"
            accessibilityLabel={`${metric.label}: ${stats[metric.statKey]}`}
          >
            <Text style={styles.count}>{formatCount(stats[metric.statKey])}</Text>
            <Text style={styles.label}>{metric.label}</Text>
          </Pressable>
        </React.Fragment>
      ))}
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      flexDirection: 'row',
      alignItems: 'stretch',
      justifyContent: 'space-between',
      paddingVertical: layout.space.xs,
    },
    item: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      paddingVertical: layout.space.xs,
    },
    itemPressed: {
      opacity: 0.7,
    },
    count: {
      ...typography.h3,
      fontFamily: fonts.sansSemiBold,
      fontSize: 18,
      lineHeight: 22,
      letterSpacing: -0.4,
      color: colors.text.primary,
    },
    label: {
      ...typography.mono,
      fontSize: 10,
      letterSpacing: 0.5,
      textTransform: 'uppercase',
      color: colors.text.muted,
    },
    divider: {
      width: hairlineWidth,
      alignSelf: 'center',
      height: 32,
      backgroundColor: colors.border.subtle,
    },
  });
}
