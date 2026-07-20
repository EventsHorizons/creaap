import React, { useMemo, useCallback } from 'react';
import { Pressable, StyleSheet, StyleProp, ViewStyle, Platform, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useTheme } from '@design-system/theme/ThemeContext';
import { layout, hairlineWidth, actionButtonSize } from '@design-system/theme';
import { pointerEventsNone } from '@design-system/theme/pointer-events';
import { Icon, resolveGlyph, type CursorIconName, type IconActionId } from '@design-system/icons';
import { useWavePress } from './useWavePress';
import type { SemanticTheme } from '@design-system/theme/palettes';

const AnimatedGradient = Animated.createAnimatedComponent(LinearGradient);

import { surfaceOverlay } from '@design-system/theme/tokens/surface-overlay';
const PRESS_SPRING = { damping: 16, stiffness: 420, mass: 0.55 };
export type CreativeAction =
  | 'save'
  | 'like'
  | 'collaborate'
  | 'follow'
  | 'share'
  | 'message'
  | 'quick';

const ACTION_TO_ICON_ACTION: Partial<Record<CreativeAction, IconActionId>> = {
  save: 'save',
  like: 'like',
  collaborate: 'collaborate',
  follow: 'follow',
  share: 'share',
  message: 'message',
};

const ACTION_ICON: Record<CreativeAction, CursorIconName> = {
  save: resolveGlyph('save'),
  like: resolveGlyph('like'),
  collaborate: resolveGlyph('collaborate'),
  follow: resolveGlyph('follow'),
  share: resolveGlyph('share'),
  message: resolveGlyph('message'),
  quick: 'sparkles',
};

import { INTERACTION_RULES } from '@features/social/domain/interaction-rules';

const ACTION_LABEL: Record<CreativeAction, string> = {
  save: INTERACTION_RULES.save.label,
  like: INTERACTION_RULES.like.label,
  collaborate: INTERACTION_RULES.collaborate.label,
  follow: INTERACTION_RULES.follow.label,
  share: INTERACTION_RULES.share.label,
  message: INTERACTION_RULES.message.label,
  quick: 'Acción rápida',
};

export interface CreativeActionButtonProps {
  action: CreativeAction;
  active?: boolean;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  size?: number;
  style?: StyleProp<ViewStyle>;
  /** Override default accessibility label (e.g. comment vs message) */
  accessibilityLabel?: string;
  /** wave = gradient on press · coral/amethyst = tint + active icon color */
  accent?: 'coral' | 'amethyst' | 'wave';
  /** overlay = icon-only on fullscreen media (no box, brand tint on press) */
  variant?: 'surface' | 'overlay';
}

function resolveIconColor(
  theme: SemanticTheme,
  options: {
    isOverlay: boolean;
    pressed: boolean;
    active: boolean;
    accent: 'coral' | 'amethyst' | 'wave';
  },
) {
  const { isOverlay, pressed, active, accent } = options;
  if (isOverlay) {
    if (active || pressed) return theme.coral;
    return surfaceOverlay.chalkSoft;
  }
  if (active && accent === 'coral') return theme.coral;
  if (active && accent === 'amethyst') return theme.amethyst;
  return theme.primaryText;
}

/** Icon-only creative actions — save, like, collaborate, follow, quick. */
export function CreativeActionButton({
  action,
  active = false,
  onPress,
  disabled,
  loading = false,
  size = actionButtonSize,
  style,
  accent,
  variant = 'surface',
  accessibilityLabel,
}: CreativeActionButtonProps) {
  const { theme, colors } = useTheme();
  const isOverlay = variant === 'overlay';
  const resolvedAccent =
    accent ?? (isOverlay || action === 'collaborate' || action === 'follow' ? 'wave' : 'coral');
  const styles = useMemo(() => createStyles(theme, size, isOverlay), [theme, size, isOverlay]);
  const { setActive, gradientStyle } = useWavePress();
  const scale = useSharedValue(1);

  const pressScaleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const iconName: CursorIconName =
    active && action === 'save'
      ? 'bookmark-check'
      : active && action === 'follow'
        ? 'circle-check'
        : ACTION_ICON[action];

  const showWave = isOverlay || resolvedAccent === 'wave';
  const isDisabled = disabled || loading;

  const handlePress = useCallback(() => {
    if (isDisabled) return;
    onPress();
  }, [isDisabled, onPress]);

  const handlePressIn = () => {
    if (isDisabled) return;
    if (isOverlay) {
      scale.value = withSpring(0.86, PRESS_SPRING);
      setActive(true);
      return;
    }
    if (resolvedAccent === 'wave') setActive(true);
  };

  const handlePressOut = () => {
    if (isOverlay) {
      scale.value = withSpring(1, PRESS_SPRING);
      setActive(false);
      return;
    }
    if (resolvedAccent === 'wave') setActive(false);
  };

  const Button = (
    <Pressable
      onPress={handlePress}
      disabled={isDisabled}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      {...(isOverlay && Platform.OS === 'web'
        ? ({
            onClick: (e: { stopPropagation?: () => void }) => e.stopPropagation?.(),
            'data-creaap-card-action': 'true',
          } as object)
        : {})}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? ACTION_LABEL[action]}
      accessibilityState={{ selected: active }}
      style={({ pressed }) => [
        styles.base,
        !isOverlay && pressed && !isDisabled && resolvedAccent !== 'wave' && styles.tintPressed,
        !isOverlay && active && resolvedAccent === 'coral' && styles.activeRing,
        !isOverlay && active && resolvedAccent === 'wave' && styles.activeWaveRing,
        isDisabled && styles.disabled,
        !isOverlay ? style : undefined,
      ]}
    >
      {({ pressed }) => (
        <>
          {showWave && !loading && (
            <AnimatedGradient
              colors={[...theme.interactiveGradient]}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={[StyleSheet.absoluteFill, styles.waveGlow, gradientStyle, pointerEventsNone]}
            />
          )}
          {loading ? (
            <ActivityIndicator
              size="small"
              color={isOverlay ? surfaceOverlay.chalkSoft : colors.text.secondary}
            />
          ) : (
            <Icon
              action={ACTION_TO_ICON_ACTION[action]}
              name={iconName}
              size={size >= 44 ? 20 : 18}
              strokeWidth={1.5}
              filled={active && action === 'like'}
              color={resolveIconColor(theme, {
                isOverlay,
                pressed,
                active,
                accent: resolvedAccent,
              })}
              tone="primary"
            />
          )}
        </>
      )}
    </Pressable>
  );

  if (isOverlay) {
    return (
      <Animated.View style={[pressScaleStyle, style]}>
        {Button}
      </Animated.View>
    );
  }

  return Button;
}

function createStyles(theme: SemanticTheme, size: number, overlay: boolean) {
  return StyleSheet.create({
    base: {
      width: size,
      height: size,
      borderRadius: layout.radius.md,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: overlay ? 'transparent' : theme.surfaceSecondary,
      borderWidth: overlay ? 0 : hairlineWidth,
      borderColor: overlay ? 'transparent' : theme.hairlineBorder,
      overflow: 'visible',
    },
    waveGlow: {
      borderRadius: layout.radius.pill,
      opacity: 0.55,
      transform: [{ scale: 0.72 }],
    },
    tintPressed: {
      backgroundColor: overlay ? surfaceOverlay.white16 : `${theme.coral}14`,
      borderColor: overlay ? surfaceOverlay.white28 : `${theme.coral}40`,
    },
    activeRing: {
      borderColor: theme.coral,
    },
    activeWaveRing: {
      borderColor: theme.amethyst,
    },
    disabled: {
      opacity: 0.45,
    },
  });
}
