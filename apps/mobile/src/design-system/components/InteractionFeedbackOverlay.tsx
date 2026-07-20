import React, { useEffect, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useInteractionFeedbackStore } from '@shared/feedback/interactionFeedbackStore';
import { useTheme } from '@design-system/theme/ThemeContext';
import { layout, typography, hairlineWidth, icon } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { Icon } from '@design-system/icons';

export function InteractionFeedbackOverlay() {
  const insets = useSafeAreaInsets();
  const message = useInteractionFeedbackStore((s) => s.message);
  const kind = useInteractionFeedbackStore((s) => s.kind);
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors, insets.bottom), [colors, insets.bottom]);

  if (!message) return null;

  return (
    <Animated.View
      entering={FadeInDown.duration(220)}
      exiting={FadeOutUp.duration(180)}
      style={styles.wrap}
      pointerEvents="none"
      accessibilityLiveRegion="polite"
    >
      <View style={styles.pill}>
        {kind === 'success' ? (
          <Icon action="success" size={icon.sm} color={colors.semantic.success} />
        ) : null}
        <Text style={styles.text} numberOfLines={2}>
          {message}
        </Text>
      </View>
    </Animated.View>
  );
}

function createStyles(colors: ColorPalette, bottomInset: number) {
  return StyleSheet.create({
    wrap: {
      position: 'absolute',
      left: layout.space.lg,
      right: layout.space.lg,
      bottom: Math.max(bottomInset + layout.space.lg, layout.space.xl),
      alignItems: 'center',
      zIndex: 9999,
    },
    pill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.sm,
      maxWidth: '100%',
      paddingHorizontal: layout.space.lg,
      paddingVertical: layout.space.md,
      borderRadius: layout.radius.pill,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.strong,
      // Zero elevation — jerarquía por hairline (Design System)
    },
    text: {
      ...typography.caption,
      color: colors.text.primary,
      flexShrink: 1,
    },
  });
}
