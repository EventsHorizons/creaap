import React, { useMemo } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  StyleProp,
  ViewStyle,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated from 'react-native-reanimated';
import { useTheme } from '@/theme/ThemeContext';
import { layout, typography, hairlineWidth, buttonSizes } from '@/theme';
import { pointerEventsNone } from '@/theme/pointer-events';
import { useWavePress } from './useWavePress';
import type { SemanticTheme } from '@/theme/palettes';

const AnimatedGradient = Animated.createAnimatedComponent(LinearGradient);

export interface ActiveGradientButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  fullWidth?: boolean;
  size?: 'sm' | 'md';
}

/** Quiet monochrome default; wave gradient reveals on press only. */
export function ActiveGradientButton({
  title,
  onPress,
  disabled,
  loading,
  style,
  fullWidth = true,
  size = 'md',
}: ActiveGradientButtonProps) {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme, size), [theme, size]);
  const { setActive, gradientStyle, labelStyle } = useWavePress({
    idle: theme.primaryText,
    active: theme.onAccent,
    threshold: 0.4,
  });

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      onPressIn={() => !disabled && setActive(true)}
      onPressOut={() => setActive(false)}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={({ pressed }) => [
        styles.wrap,
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}
    >
      <View style={styles.base}>
        <AnimatedGradient
          colors={[...theme.interactiveGradient]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={[StyleSheet.absoluteFill, gradientStyle, pointerEventsNone]}
        />
        {loading ? (
          <ActivityIndicator color={theme.primaryText} size="small" />
        ) : (
          <Animated.Text style={[styles.label, labelStyle]}>{title}</Animated.Text>
        )}
      </View>
    </Pressable>
  );
}

function createStyles(theme: SemanticTheme, size: 'sm' | 'md') {
  const spec = buttonSizes[size];

  return StyleSheet.create({
    wrap: {
      borderRadius: layout.radius.md,
      overflow: 'hidden',
    },
    fullWidth: { width: '100%' },
    base: {
      minHeight: spec.height,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spec.paddingH,
      backgroundColor: theme.glassSurface,
      borderWidth: hairlineWidth,
      borderColor: theme.hairlineGlass,
      borderRadius: layout.radius.md,
      overflow: 'hidden',
    },
    label: {
      ...typography.button,
      fontSize: spec.fontSize,
      zIndex: 1,
    },
    pressed: {
      opacity: 0.96,
    },
    disabled: {
      opacity: 0.45,
    },
  });
}
