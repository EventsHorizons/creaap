import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { layout } from '@design-system/theme';
import { pointerEventsNone } from '@design-system/theme/pointer-events';
import { useTheme } from '@design-system/theme/ThemeContext';
import { getGradients } from '@design-system/theme';

interface PressAccentProps {
  active: boolean;
  style?: ViewStyle;
  borderRadius?: number;
}

/** Acento morado estático — fade suave al presionar, sin movimiento ni loop */
export function PressAccent({ active, style, borderRadius = layout.radius.md }: PressAccentProps) {
  const { colors } = useTheme();
  const gradients = getGradients(colors);
  const opacity = useSharedValue(0);

  React.useEffect(() => {
    opacity.value = withTiming(active ? 1 : 0, {
      duration: active ? 140 : 220,
      easing: Easing.out(Easing.cubic),
    });
  }, [active, opacity]);

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[StyleSheet.absoluteFill, { borderRadius, overflow: 'hidden' }, overlayStyle, style, pointerEventsNone]}
    >
      <LinearGradient
        colors={[...gradients.accent]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={StyleSheet.absoluteFill}
      />
    </Animated.View>
  );
}
