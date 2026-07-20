import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import type { Href } from 'expo-router';
import { useSafeGoBack } from '@core/navigation/safe-go-back';
import { useTheme } from '@design-system/theme/ThemeContext';
import { IconButton } from './IconButton';
import { AppIcon, TabIcons } from '@design-system/icons';

interface BackButtonProps {
  onPress?: () => void;
  fallback?: Href;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

/** Back control with safe dismiss / pop / replace fallback. */
export function BackButton({
  onPress,
  fallback = '/(tabs)/discover',
  style,
  accessibilityLabel = 'Volver',
}: BackButtonProps) {
  const { theme } = useTheme();
  const safeBack = useSafeGoBack(fallback);

  return (
    <IconButton
      onPress={onPress ?? safeBack}
      style={style}
      accessibilityLabel={accessibilityLabel}
    >
      <AppIcon name={TabIcons.back} size={18} color={theme.primaryText} />
    </IconButton>
  );
}
