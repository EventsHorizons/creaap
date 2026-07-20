import React, { useMemo } from 'react';
import { View, Text } from 'react-native';
import type { RetentionHome } from '@creaap/types';
import { useTheme } from '@design-system/theme/ThemeContext';
import { createPulseStyles } from './retentionPanelStyles';

interface WeeklyPulseCardProps {
  pulse: RetentionHome['weeklyPulse'];
}

export function WeeklyPulseCard({ pulse }: WeeklyPulseCardProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createPulseStyles(colors), [colors]);
  const total = pulse.interactions + pulse.saves;

  if (total < 2) return null;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Tu semana creativa</Text>
      <View style={styles.stats}>
        <PulseStat label="Interacciones" value={pulse.interactions} styles={styles} />
        <PulseStat label="Guardados" value={pulse.saves} styles={styles} />
        <PulseStat label="Colaboraciones" value={pulse.collaborations} styles={styles} />
      </View>
    </View>
  );
}

function PulseStat({
  label,
  value,
  styles,
}: {
  label: string;
  value: number;
  styles: ReturnType<typeof createPulseStyles>;
}) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}
