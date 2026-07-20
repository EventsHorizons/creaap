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
import { CursorIcon } from '@design-system/icons';
import Animated from 'react-native-reanimated';
import { useTheme } from '@design-system/theme/ThemeContext';
import { hairlineWidth, premiumButtonSizes, fonts, premiumHeroHeight, premiumHeroPaddingH, type PremiumButtonSize } from '@design-system/theme';
import type { SemanticTheme } from '@design-system/theme/palettes';
import { usePremiumPress } from './usePremiumPress';
import { wrapPressForWeb } from '@shared/utils/webA11y';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  fullWidth?: boolean;
  size?: PremiumButtonSize;
  showArrow?: boolean;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  loading,
  disabled,
  style,
  fullWidth = true,
  size = 'md',
  showArrow = false,
}: ButtonProps) {
  const { theme, colors } = useTheme();
  const isDisabled = disabled || loading;
  const styles = useMemo(() => createStyles(theme, size, variant), [theme, size, variant]);
  const { animatedStyle, onPressIn, onPressOut } = usePremiumPress(isDisabled);
  const iconSize = premiumButtonSizes[size].icon;
  const labelColor =
    variant === 'primary'
      ? colors.interactive.primaryFg
      : variant === 'ghost'
        ? theme.secondaryText
        : theme.primaryText;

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
          <ActivityIndicator color={labelColor} size="small" />
        ) : (
          <>
            <Text style={styles.label}>{title}</Text>
            {showArrow ? (
              <View style={styles.arrow}>
                <CursorIcon name="arrow-right" size={iconSize} color={labelColor} strokeWidth={1.5} />
              </View>
            ) : null}
          </>
        )}
      </Pressable>
    </Animated.View>
  );
}

function createStyles(theme: SemanticTheme, size: PremiumButtonSize, variant: ButtonVariant) {
  const spec = premiumButtonSizes[size];
  const variantStyle = (() => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: theme.buttonPrimaryBg,
          borderColor: 'transparent',
          labelColor: theme.buttonPrimaryFg,
        };
      case 'secondary':
        return {
          backgroundColor: theme.cardSurface,
          borderColor: theme.hairlineBorder,
          labelColor: theme.primaryText,
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          borderColor: theme.hairlineBorder,
          labelColor: theme.primaryText,
        };
      case 'ghost':
        return {
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          labelColor: theme.secondaryText,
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
    },
    fullWidth: { width: '100%' },
    label: {
      fontFamily: fonts.sansSemiBold,
      fontSize: spec.fontSize,
      lineHeight: 20,
      letterSpacing: -0.1,
      color: variantStyle.labelColor,
    },
    arrow: { marginLeft: spec.gap },
    disabled: { opacity: 0.45 },
  });
}

/** Hero CTA — landing / onboarding primary action */
export function ButtonHero({
  title,
  onPress,
  onPressIn: onPressInExternal,
  onPressOut: onPressOutExternal,
  loading,
  disabled,
  style,
  showArrow = true,
}: Omit<ButtonProps, 'variant' | 'size' | 'fullWidth'> & {
  onPressIn?: () => void;
  onPressOut?: () => void;
}) {
  const { theme } = useTheme();
  const isDisabled = disabled || loading;
  const styles = useMemo(() => createHeroStyles(theme), [theme]);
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
        style={[styles.base, isDisabled && styles.disabled]}
      >
        {loading ? (
          <ActivityIndicator color={theme.buttonPrimaryFg} size="small" />
        ) : (
          <>
            <Text style={styles.label}>{title}</Text>
            {showArrow ? (
              <View style={styles.heroArrow}>
                <CursorIcon name="arrow-right" size={18} color={theme.buttonPrimaryFg} strokeWidth={1.5} />
              </View>
            ) : null}
          </>
        )}
      </Pressable>
    </Animated.View>
  );
}

function createHeroStyles(theme: SemanticTheme) {
  return StyleSheet.create({
    base: {
      height: premiumHeroHeight,
      paddingHorizontal: premiumHeroPaddingH,
      borderRadius: 16,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.buttonPrimaryBg,
    },
    label: {
      fontFamily: fonts.sansSemiBold,
      fontSize: 16,
      lineHeight: 22,
      letterSpacing: -0.1,
      color: theme.buttonPrimaryFg,
    },
    heroArrow: { marginLeft: 10 },
    disabled: { opacity: 0.45 },
  });
}

/** FAB — 56px circular primary action */
export function ButtonFab({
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
  const { theme } = useTheme();
  const { animatedStyle, onPressIn, onPressOut } = usePremiumPress();
  const styles = useMemo(() => createFabStyles(theme), [theme]);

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

function createFabStyles(theme: SemanticTheme) {
  return StyleSheet.create({
    wrap: { alignItems: 'center', justifyContent: 'center' },
    fab: {
      width: 56,
      height: 56,
      borderRadius: 28,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.buttonPrimaryBg,
    },
  });
}
