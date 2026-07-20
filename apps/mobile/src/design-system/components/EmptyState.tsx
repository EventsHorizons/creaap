import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Button } from './Button';
import { AppIcon, TabIcons, type AppIconName } from '@design-system/icons';
import { layout, typography, hairlineWidth } from '@design-system/theme';
import { useTheme } from '@design-system/theme/ThemeContext';
import type { ColorPalette } from '@design-system/theme/palettes';

interface EmptyStateProps {
  iconName?: AppIconName;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  /** Semántico — misma UI; aclara error vs empty para a11y y contratos UX. */
  variant?: 'empty' | 'error';
}

export function EmptyState({
  iconName = TabIcons.sparkles,
  title,
  description,
  actionLabel,
  onAction,
  variant = 'empty',
}: EmptyStateProps) {
  const { colors, theme } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View
      style={styles.container}
      accessibilityRole={variant === 'error' ? 'alert' : undefined}
      accessibilityLabel={variant === 'error' ? `Error: ${title}` : title}
    >
      <View style={styles.iconRing}>
        <LinearGradient
          colors={[...theme.interactiveGradient]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFillObject}
        />
        <View style={styles.iconInner}>
          <AppIcon name={iconName} size={22} color={colors.text.primary} />
        </View>
      </View>
      <Text style={styles.title}>{title}</Text>
      {description ? <Text style={styles.description}>{description}</Text> : null}
      {actionLabel && onAction ? (
        <Button title={actionLabel} onPress={onAction} variant="primary" style={styles.button} />
      ) : null}
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: layout.space['2xl'],
      gap: layout.space.md,
    },
    iconRing: {
      width: 56,
      height: 56,
      borderRadius: 28,
      padding: 1.5,
      marginBottom: layout.space.xs,
      overflow: 'hidden',
    },
    iconInner: {
      flex: 1,
      borderRadius: 26,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    title: {
      ...typography.h2,
      color: colors.text.primary,
      textAlign: 'center',
    },
    description: {
      ...typography.body,
      fontSize: 14,
      color: colors.text.secondary,
      textAlign: 'center',
      maxWidth: 280,
      lineHeight: 21,
    },
    button: { marginTop: layout.space.sm, maxWidth: 240 },
  });
}

