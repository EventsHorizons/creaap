import { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, fonts, layout, hairlineWidth } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';

type UploadProgressBarProps = {
  progress: number;
  label?: string;
};

export function UploadProgressBar({ progress, label = 'Subiendo…' }: UploadProgressBarProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const clamped = Math.min(100, Math.max(0, progress));

  const fillStyle = useAnimatedStyle(() => ({
    width: withTiming(`${clamped}%`, { duration: 200 }),
  }));

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.pct}>{Math.round(clamped)}%</Text>
      </View>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, fillStyle]} />
      </View>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: { gap: layout.space.xs },
    row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    label: { ...typography.caption, fontFamily: fonts.sansMedium, color: colors.text.secondary },
    pct: { ...typography.caption, color: colors.text.muted },
    track: {
      height: 4,
      borderRadius: layout.radius.pill,
      backgroundColor: colors.border.subtle,
      overflow: 'hidden',
    },
    fill: { height: '100%', backgroundColor: colors.text.primary },
  });
}
