import React, { useMemo } from 'react';
import { Pressable, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import Animated from 'react-native-reanimated';
import { useTheme } from '@design-system/theme/ThemeContext';
import {
  layout,
  hairlineWidth,
  iconButtonSizes,
  premiumIconButtonRadius,
  type IconButtonSize,
} from '@design-system/theme';
import type { SemanticTheme } from '@design-system/theme/palettes';
import { usePremiumPress } from './usePremiumPress';
import { wrapPressForWeb } from '@shared/utils/webA11y';
import { hitSlopForSize } from '@design-system/a11y/touch-target';
import { A11Y } from '@design-system/theme/design-tokens';

export type IconButtonVariant = 'ghost' | 'outline' | 'secondary';

interface IconButtonProps {
  onPress?: () => void;
  children: React.ReactNode;
  size?: number | IconButtonSize;
  variant?: IconButtonVariant;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  disabled?: boolean;
  /** Scale press animation — default true for secondary/premium sizes */
  animated?: boolean;
}

function resolveDimension(size: number | IconButtonSize): number {
  return typeof size === 'number' ? size : iconButtonSizes[size];
}

function hitSlopFor(size: number) {
  return hitSlopForSize(size, A11Y.minTouchTarget);
}

export function IconButton({
  onPress,
  children,
  size = 'md',
  variant = 'ghost',
  style,
  accessibilityLabel,
  disabled,
  animated,
}: IconButtonProps) {
  const { theme, colors } = useTheme();
  const dimension = resolveDimension(size);
  const useAnimation = animated ?? (variant === 'secondary' || size === 'premium');
  const styles = useMemo(
    () => createStyles(theme, colors.surface.pressed, dimension, variant),
    [theme, colors.surface.pressed, dimension, variant],
  );
  const { animatedStyle, onPressIn, onPressOut } = usePremiumPress(disabled);

  const pressable = (
    <Pressable
      onPress={onPress ? wrapPressForWeb(onPress) : undefined}
      disabled={disabled}
      onPressIn={useAnimation ? onPressIn : undefined}
      onPressOut={useAnimation ? onPressOut : undefined}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={hitSlopFor(dimension)}
      style={({ pressed }) => [
        styles.base,
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {children}
    </Pressable>
  );

  if (useAnimation) {
    return <Animated.View style={animatedStyle}>{pressable}</Animated.View>;
  }

  return pressable;
}

function createStyles(
  theme: SemanticTheme,
  pressBg: string,
  size: number,
  variant: IconButtonVariant,
) {
  const radius =
    size >= iconButtonSizes.premium ? premiumIconButtonRadius : layout.radius.sm;

  return StyleSheet.create({
    base: {
      width: size,
      height: size,
      borderRadius: radius,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: variant === 'secondary' ? theme.cardSurface : 'transparent',
      borderWidth: variant === 'ghost' ? 0 : hairlineWidth,
      borderColor: theme.hairlineBorder,
    },
    pressed: {
      backgroundColor: pressBg,
    },
    disabled: {
      opacity: 0.45,
    },
  });
}

/** Circular icon button — avatars, send, toolbar */
export function IconButtonCircle({
  children,
  ...props
}: IconButtonProps) {
  const dimension = resolveDimension(props.size ?? 'md');
  return (
    <IconButton
      {...props}
      style={[{ borderRadius: dimension / 2 }, props.style]}
    >
      {children}
    </IconButton>
  );
}
