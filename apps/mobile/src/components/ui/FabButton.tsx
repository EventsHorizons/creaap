import React, { useMemo } from 'react';
import { Pressable, StyleSheet, ViewStyle, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated from 'react-native-reanimated';
import { CursorIcon } from './CursorIcon';
import { useWavePress } from './useWavePress';
import { useTheme } from '@/theme/ThemeContext';
import { hairlineWidth, fabSize } from '@/theme';
import type { SemanticTheme } from '@/theme/palettes';

const AnimatedGradient = Animated.createAnimatedComponent(LinearGradient);

interface FabButtonProps {
  onPress: () => void;
  style?: ViewStyle;
}

/** Central tab FAB — quiet surface, wave gradient on press. */
export function FabButton({ onPress, style }: FabButtonProps) {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { setActive, gradientStyle } = useWavePress();

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => setActive(true)}
      onPressOut={() => setActive(false)}
      style={[styles.wrap, style]}
      accessibilityRole="button"
      accessibilityLabel="Crear contenido"
    >
      <View style={styles.fab}>
        <AnimatedGradient
          pointerEvents="none"
          colors={[...theme.interactiveGradient]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={[StyleSheet.absoluteFill, gradientStyle]}
        />
        <CursorIcon name="plus" size={22} strokeWidth={1.5} color={theme.primaryText} tone="primary" />
      </View>
    </Pressable>
  );
}

function createStyles(theme: SemanticTheme) {
  const radius = fabSize / 2;
  return StyleSheet.create({
    wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', top: -10 },
    fab: {
      width: fabSize,
      height: fabSize,
      borderRadius: radius,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.cardSurface,
      borderWidth: hairlineWidth,
      borderColor: theme.hairlineBorder,
      overflow: 'hidden',
    },
  });
}
