import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { Href } from 'expo-router';
import { typography, layout, hairlineWidth } from '@design-system/theme';
import { useTheme } from '@design-system/theme/ThemeContext';
import type { ColorPalette } from '@design-system/theme/palettes';
import { BackButton } from './BackButton';
import { Header } from './Header';

interface ScreenHeaderProps {
  title?: string;
  subtitle?: string;
  onBack?: () => void;
  /** Show back button using safe navigation when onBack is omitted */
  showBack?: boolean;
  backFallback?: Href;
  right?: React.ReactNode;
  large?: boolean;
  style?: ViewStyle;
}

export function ScreenHeader({
  title,
  subtitle,
  onBack,
  showBack,
  backFallback = '/(tabs)/discover',
  right,
  large,
  style,
}: ScreenHeaderProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createHeaderStyles(colors), [colors]);
  const showBackButton = showBack ?? !!onBack;

  const backControl = showBackButton ? (
    <BackButton onPress={onBack} fallback={backFallback} />
  ) : undefined;

  if (!large && title) {
    return (
      <Header
        title={title}
        subtitle={subtitle}
        bordered
        style={style}
        left={backControl}
        right={right}
      />
    );
  }

  return (
    <View style={[styles.wrap, style]}>
      <View style={styles.row}>
        {backControl ?? <View style={styles.iconSpacer} />}
        {right ?? <View style={styles.iconSpacer} />}
      </View>
      {title ? (
        <Text style={[large ? styles.display : styles.title, !showBackButton && styles.titleFlush]}>
          {title}
        </Text>
      ) : null}
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

export function Screen({
  children,
  edges = ['top'] as ('top' | 'bottom' | 'left' | 'right')[],
  style,
}: {
  children: React.ReactNode;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
  style?: ViewStyle;
}) {
  const { colors } = useTheme();
  const screenStyles = useMemo(() => createScreenStyles(colors), [colors]);

  return (
    <SafeAreaView style={[screenStyles.screen, style]} edges={edges}>
      {children}
    </SafeAreaView>
  );
}

function createHeaderStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      paddingHorizontal: layout.space.md,
      paddingTop: layout.space.sm,
      paddingBottom: layout.space.md,
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      minHeight: 40,
    },
    iconSpacer: { width: 36 },
    display: {
      ...typography.display,
      fontSize: 34,
      lineHeight: 40,
      letterSpacing: -1.1,
      color: colors.text.primary,
      marginTop: layout.space.lg,
    },
    title: {
      ...typography.title,
      color: colors.text.primary,
      marginTop: layout.space.sm,
    },
    titleFlush: { marginTop: layout.space.md },
    subtitle: {
      ...typography.body,
      color: colors.text.secondary,
      marginTop: layout.space.sm,
      maxWidth: 320,
    },
  });
}

function createScreenStyles(colors: ColorPalette) {
  return StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.bg.primary },
  });
}

export { Header } from './Header';
