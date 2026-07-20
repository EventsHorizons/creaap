import React, { useMemo } from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import { layout, hairlineWidth } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';

export interface MediaCardFrameProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  /** Default media radius + elevated surface */
  variant?: 'feed' | 'flat';
}

/** Elevated media card shell — Feed, library tiles */
export function MediaCardFrame({ children, style, variant = 'feed' }: MediaCardFrameProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors, variant), [colors, variant]);

  return <View style={[styles.frame, style]}>{children}</View>;
}

function createStyles(colors: ColorPalette, variant: 'feed' | 'flat') {
  return StyleSheet.create({
    frame: {
      backgroundColor: variant === 'feed' ? colors.bg.elevated : colors.bg.secondary,
      borderRadius: layout.radius.media,
      overflow: 'hidden',
      marginBottom: variant === 'feed' ? layout.space.lg : 0,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
  });
}
