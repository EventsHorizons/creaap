import React, { useEffect, useMemo } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
  Easing,
} from 'react-native-reanimated';
import { layout } from '@design-system/theme';
import { useTheme } from '@design-system/theme/ThemeContext';
import { useExperience } from '@shared/hooks/useExperience';
import type { ColorPalette } from '@design-system/theme/palettes';

const SHIMMER_WIDTH = Dimensions.get('window').width;

function ShimmerBlock({
  style,
  baseColor,
  highlightColor,
  pulse,
}: {
  style: object;
  baseColor: string;
  highlightColor: string;
  pulse: Animated.SharedValue<number>;
}) {
  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: interpolate(pulse.value, [0, 1], [-SHIMMER_WIDTH, SHIMMER_WIDTH]),
      },
    ],
  }));

  return (
    <View style={[style, { backgroundColor: baseColor, overflow: 'hidden' }]}>
      <Animated.View
        style={[
          StyleSheet.absoluteFillObject,
          { backgroundColor: highlightColor, opacity: 0.35, width: '40%' },
          shimmerStyle,
        ]}
      />
    </View>
  );
}

export function LoadingSkeleton({ variant = 'card' }: { variant?: 'card' | 'list' | 'profile' }) {
  const { colors, theme } = useTheme();
  const { reduceMotion, preset } = useExperience();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const pulse = useSharedValue(0);

  useEffect(() => {
    if (reduceMotion) {
      pulse.value = 0;
      return;
    }
    pulse.value = withRepeat(
      withTiming(1, { duration: preset.enteringMs > 0 ? 1200 : 0, easing: Easing.inOut(Easing.ease) }),
      -1,
      false,
    );
  }, [pulse, reduceMotion, preset.enteringMs]);

  const blockProps = {
    baseColor: theme.skeletonBase,
    highlightColor: theme.skeletonHighlight,
    pulse,
  };

  if (variant === 'list') {
    return (
      <View style={styles.list}>
        {[1, 2, 3, 4].map((i) => (
          <ShimmerBlock key={i} style={styles.listItem} {...blockProps} />
        ))}
      </View>
    );
  }

  if (variant === 'profile') {
    return (
      <View style={styles.profile}>
        <ShimmerBlock style={styles.cover} {...blockProps} />
        <ShimmerBlock style={styles.avatar} {...blockProps} />
        <ShimmerBlock style={[styles.line, styles.lineLg]} {...blockProps} />
        <ShimmerBlock style={[styles.line, styles.lineMd]} {...blockProps} />
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <ShimmerBlock style={styles.cardBlock} {...blockProps} />
      <ShimmerBlock style={[styles.line, styles.lineLg, { marginTop: layout.space.lg }]} {...blockProps} />
      <ShimmerBlock style={[styles.line, styles.lineSm, { marginTop: layout.space.sm }]} {...blockProps} />
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    card: { flex: 1, padding: layout.space.xl },
    cardBlock: {
      flex: 1,
      borderRadius: layout.radius.media,
    },
    line: { height: 11, borderRadius: layout.radius.sm },
    lineLg: { width: '52%' },
    lineMd: { width: '36%' },
    lineSm: { width: '24%' },
    list: { padding: layout.space.xl, gap: layout.space.md },
    listItem: { height: 68, borderRadius: layout.radius.card },
    profile: { padding: layout.space.xl },
    cover: { height: 160, borderRadius: layout.radius.media },
    avatar: {
      width: 72,
      height: 72,
      borderRadius: 36,
      marginTop: -36,
      marginLeft: layout.space.xl,
    },
  });
}
