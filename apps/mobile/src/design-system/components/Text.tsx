import React, { useMemo } from 'react';
import { Text as RNText, type TextProps as RNTextProps, type TextStyle } from 'react-native';
import { typography } from '@design-system/theme';
import { useTheme } from '@design-system/theme/ThemeContext';
import type { ColorPalette } from '@design-system/theme/palettes';

export type TextVariant =
  | 'display'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'title'
  | 'bodyLarge'
  | 'body'
  | 'bodyMedium'
  | 'bodySmall'
  | 'caption'
  | 'label'
  | 'metadata'
  | 'button';

export type TextColor = 'primary' | 'secondary' | 'tertiary' | 'muted' | 'inverse' | 'brand';

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  color?: TextColor;
  children: React.ReactNode;
}

const VARIANT_STYLE: Record<TextVariant, TextStyle> = {
  display: typography.display,
  h1: typography.h1,
  h2: typography.h2,
  h3: typography.h3,
  title: typography.title,
  bodyLarge: typography.bodyLarge,
  body: typography.body,
  bodyMedium: typography.bodyMedium,
  bodySmall: typography.bodySmall,
  caption: typography.caption,
  label: typography.label,
  metadata: typography.metadata,
  button: typography.button,
};

function resolveColor(colors: ColorPalette, color: TextColor): string {
  switch (color) {
    case 'secondary':
      return colors.text.secondary;
    case 'tertiary':
      return colors.text.tertiary;
    case 'muted':
      return colors.text.muted;
    case 'inverse':
      return colors.text.inverse;
    case 'brand':
      return colors.scheme.amethyst;
    default:
      return colors.text.primary;
  }
}

export function Text({
  variant = 'body',
  color = 'primary',
  style,
  children,
  ...props
}: TextProps) {
  const { colors } = useTheme();
  const textStyle = useMemo(
    () => [VARIANT_STYLE[variant], { color: resolveColor(colors, color) }, style],
    [variant, color, colors, style],
  );

  return (
    <RNText style={textStyle} {...props}>
      {children}
    </RNText>
  );
}
