import React, { useMemo } from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
  ViewStyle,
  StyleProp,
} from 'react-native';
import { CursorIcon } from '@/components/icons';
import Animated from 'react-native-reanimated';
import { useTheme } from '@/theme/ThemeContext';
import { hairlineWidth, premiumButtonSizes, fonts } from '@/theme';
import type { SemanticTheme } from '@/theme/palettes';
import { usePremiumPress, premiumShadow } from './usePremiumPress';
import { wrapPressForWeb } from '@/utils/webA11y';

export type PremiumButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';

export interface PremiumButtonProps {
  title: string;
  onPress: () => void;
  variant?: PremiumButtonVariant;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
  /** Trailing arrow — Cursor-style secondary / outline CTAs */
  showArrow?: boolean;
}

export function PremiumButton({
  title,
  onPress,
  variant = 'primary',
  loading,
  disabled,
  style,
  fullWidth = false,
  size = 'md',
  showArrow = false,
}: PremiumButtonProps) {
  const { theme, isDark } = useTheme();
  const isDisabled = disabled || loading;
  const styles = useMemo(
    () => createStyles(theme, isDark, size, variant),
    [theme, isDark, size, variant],
  );
  const { animatedStyle, onPressIn, onPressOut } = usePremiumPress(isDisabled);
  const iconSize = premiumButtonSizes[size].icon;
  const arrowColor =
    variant === 'primary'
      ? isDark
        ? '#1E1F25'
        : '#F6F2EC'
      : variant === 'ghost'
        ? theme.secondaryText
        : theme.primaryText;

  const spinnerColor = arrowColor;

  return (
    <Animated.View style={[fullWidth && styles.fullWidthWrap, animatedStyle, style]}>
      <Pressable
        onPress={wrapPressForWeb(onPress)}
        disabled={isDisabled}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        accessibilityRole="button"
        accessibilityLabel={title}
        accessibilityState={{ disabled: isDisabled, busy: loading }}
        style={[styles.base, fullWidth && styles.fullWidth, isDisabled && styles.disabled]}
      >
        {loading ? (
          <ActivityIndicator color={spinnerColor} size="small" />
        ) : (
          <>
            <Text style={styles.label}>{title}</Text>
            {showArrow ? (
              <View style={styles.arrow}>
                <CursorIcon
                  name="arrow-right"
                  size={iconSize}
                  color={arrowColor}
                  strokeWidth={1.5}
                />
              </View>
            ) : null}
          </>
        )}
      </Pressable>
    </Animated.View>
  );
}

function createStyles(
  theme: SemanticTheme,
  isDark: boolean,
  size: 'sm' | 'md' | 'lg',
  variant: PremiumButtonVariant,
) {
  const spec = premiumButtonSizes[size];
  const iconSize = spec.icon;
  const primaryBg = isDark ? '#F6F2EC' : '#1E1F25';
  const primaryFg = isDark ? '#1E1F25' : '#F6F2EC';

  const variantStyle = (() => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: primaryBg,
          borderColor: 'transparent',
          labelColor: primaryFg,
          shadow: premiumShadow(isDark, true),
        };
      case 'secondary':
        return {
          backgroundColor: theme.cardSurface,
          borderColor: theme.hairlineBorder,
          labelColor: theme.primaryText,
          shadow: premiumShadow(isDark),
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          borderColor: theme.hairlineBorder,
          labelColor: theme.primaryText,
          shadow: {},
        };
      case 'ghost':
        return {
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          labelColor: theme.secondaryText,
          shadow: {},
        };
    }
  })();

  return StyleSheet.create({
    fullWidthWrap: { width: '100%' },
    base: {
      height: spec.height,
      minHeight: spec.height,
      borderRadius: spec.radius,
      paddingHorizontal: spec.paddingH,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      borderWidth: variant === 'ghost' ? 0 : hairlineWidth,
      backgroundColor: variantStyle.backgroundColor,
      borderColor: variantStyle.borderColor,
      ...variantStyle.shadow,
    },
    fullWidth: { width: '100%' },
    label: {
      fontFamily: fonts.sansSemiBold,
      fontSize: spec.fontSize,
      lineHeight: 20,
      letterSpacing: -0.1,
      color: variantStyle.labelColor,
    },
    arrow: {
      marginLeft: spec.gap,
    },
    disabled: { opacity: 0.45 },
  });
}

/** Hero CTA — landing / onboarding primary action */
export function PremiumHeroCta({
  title,
  onPress,
  onPressIn: onPressInExternal,
  onPressOut: onPressOutExternal,
  loading,
  disabled,
  style,
  showArrow = true,
}: Omit<PremiumButtonProps, 'variant' | 'size' | 'fullWidth'> & {
  showArrow?: boolean;
  onPressIn?: () => void;
  onPressOut?: () => void;
}) {
  const { theme, isDark } = useTheme();
  const isDisabled = disabled || loading;
  const styles = useMemo(() => createHeroStyles(isDark), [isDark]);
  const { animatedStyle, onPressIn, onPressOut } = usePremiumPress(isDisabled);

  return (
    <Animated.View style={[animatedStyle, style]}>
      <Pressable
        onPress={wrapPressForWeb(onPress)}
        disabled={isDisabled}
        onPressIn={() => {
          onPressInExternal?.();
          onPressIn();
        }}
        onPressOut={() => {
          onPressOutExternal?.();
          onPressOut();
        }}
        accessibilityRole="button"
        accessibilityLabel={title}
        style={[styles.base, isDisabled && { opacity: 0.45 }]}
      >
        {loading ? (
          <ActivityIndicator color={isDark ? '#1E1F25' : '#F6F2EC'} size="small" />
        ) : (
          <>
            <Text style={styles.label}>{title}</Text>
            {showArrow ? (
              <View style={styles.heroArrow}>
                <CursorIcon
                  name="arrow-right"
                  size={18}
                  color={isDark ? '#1E1F25' : '#F6F2EC'}
                  strokeWidth={1.5}
                />
              </View>
            ) : null}
          </>
        )}
      </Pressable>
    </Animated.View>
  );
}

function createHeroStyles(isDark: boolean) {
  const bg = isDark ? '#F6F2EC' : '#1E1F25';
  const fg = isDark ? '#1E1F25' : '#F6F2EC';
  return StyleSheet.create({
    base: {
      height: 52,
      paddingHorizontal: 32,
      borderRadius: 16,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: bg,
      ...premiumShadow(isDark, true),
    },
    label: {
      fontFamily: fonts.sansSemiBold,
      fontSize: 16,
      lineHeight: 22,
      letterSpacing: -0.1,
      color: fg,
    },
    heroArrow: {
      marginLeft: 10,
    },
  });
}

/** Premium icon button — 48×48 */
export function PremiumIconButton({
  onPress,
  children,
  label,
  disabled,
  variant = 'secondary',
  style,
}: {
  onPress?: () => void;
  children: React.ReactNode;
  label: string;
  disabled?: boolean;
  variant?: 'secondary' | 'ghost' | 'outline';
  style?: StyleProp<ViewStyle>;
}) {
  const { theme, isDark } = useTheme();
  const { animatedStyle, onPressIn, onPressOut } = usePremiumPress(disabled);
  const styles = useMemo(() => createIconStyles(theme, variant, isDark), [theme, variant, isDark]);

  return (
    <Animated.View style={[animatedStyle, style]}>
      <Pressable
        onPress={wrapPressForWeb(onPress)}
        disabled={disabled}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        accessibilityRole="button"
        accessibilityLabel={label}
        style={({ pressed }) => [
          styles.base,
          pressed && variant === 'ghost' && styles.ghostPressed,
          disabled && styles.disabled,
        ]}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}

function createIconStyles(
  theme: SemanticTheme,
  variant: 'secondary' | 'ghost' | 'outline',
  isDark: boolean,
) {
  return StyleSheet.create({
    base: {
      width: 48,
      height: 48,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: variant === 'ghost' ? 'transparent' : theme.cardSurface,
      borderWidth: variant === 'ghost' ? 0 : hairlineWidth,
      borderColor: theme.hairlineBorder,
      ...(variant !== 'ghost' ? premiumShadow(isDark) : {}),
    },
    ghostPressed: { backgroundColor: `${theme.primaryText}0A` },
    disabled: { opacity: 0.45 },
  });
}

/** Premium FAB — 56px circular */
export function PremiumFab({
  onPress,
  children,
  label,
  style,
}: {
  onPress: () => void;
  children: React.ReactNode;
  label: string;
  style?: StyleProp<ViewStyle>;
}) {
  const { theme, isDark } = useTheme();
  const { animatedStyle, onPressIn, onPressOut } = usePremiumPress();
  const styles = useMemo(() => createFabStyles(theme, isDark), [theme, isDark]);

  return (
    <Animated.View style={[styles.wrap, animatedStyle, style]}>
      <Pressable
        onPress={wrapPressForWeb(onPress)}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        accessibilityRole="button"
        accessibilityLabel={label}
        style={styles.fab}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}

function createFabStyles(theme: SemanticTheme, isDark: boolean) {
  const bg = isDark ? '#F6F2EC' : '#1E1F25';
  return StyleSheet.create({
    wrap: { alignItems: 'center', justifyContent: 'center' },
    fab: {
      width: 56,
      height: 56,
      borderRadius: 28,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: bg,
      ...premiumShadow(isDark, true),
    },
  });
}
