import React from 'react';
import { AppIcon } from '@design-system/icons';
import { useTheme } from '@design-system/theme/ThemeContext';
import { IconButton } from './IconButton';

interface SendButtonProps {
  onPress: () => void;
  disabled?: boolean;
}

export function SendButton({ onPress, disabled }: SendButtonProps) {
  const { theme } = useTheme();

  return (
    <IconButton
      onPress={onPress}
      disabled={disabled}
      size="xl"
      variant="outline"
      accessibilityLabel="Enviar mensaje"
    >
      <AppIcon name="send" size={18} color={theme.primaryText} />
    </IconButton>
  );
}
