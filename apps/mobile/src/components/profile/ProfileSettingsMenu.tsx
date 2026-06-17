import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TouchableWithoutFeedback,
} from 'react-native';
import { AppModal } from '@/components/ui/AppModal';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, radius, hairlineWidth, fonts } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';

interface ProfileSettingsMenuProps {
  visible: boolean;
  onClose: () => void;
  onSettings: () => void;
  onEdit: () => void;
  onPrivacy: () => void;
  onNotifications: () => void;
  onHelp: () => void;
  onLogout: () => void;
}

const ITEMS = [
  { key: 'settings', label: 'Ajustes' },
  { key: 'edit', label: 'Editar perfil' },
  { key: 'privacy', label: 'Privacidad' },
  { key: 'notifications', label: 'Notificaciones' },
  { key: 'help', label: 'Ayuda' },
  { key: 'logout', label: 'Cerrar sesión', destructive: true },
] as const;

export function ProfileSettingsMenu({
  visible,
  onClose,
  onSettings,
  onEdit,
  onPrivacy,
  onNotifications,
  onHelp,
  onLogout,
}: ProfileSettingsMenuProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const handlers: Record<(typeof ITEMS)[number]['key'], () => void> = {
    settings: () => {
      onClose();
      onSettings();
    },
    edit: () => {
      onClose();
      onEdit();
    },
    privacy: () => {
      onClose();
      onPrivacy();
    },
    notifications: () => {
      onClose();
      onNotifications();
    },
    help: () => {
      onClose();
      onHelp();
    },
    logout: () => {
      onClose();
      onLogout();
    },
  };

  return (
    <AppModal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View entering={FadeIn.duration(180)} style={styles.backdrop} />
      </TouchableWithoutFeedback>
      <Animated.View entering={SlideInDown.duration(240)} style={styles.sheet}>
        <View style={styles.handle} />
        {ITEMS.map((item) => (
          <Pressable
            key={item.key}
            onPress={handlers[item.key]}
            style={({ pressed }) => [styles.item, pressed && styles.itemPressed]}
            accessibilityRole="button"
          >
            <Text
              style={[
                styles.itemLabel,
                'destructive' in item && item.destructive && styles.destructive,
              ]}
            >
              {item.label}
            </Text>
          </Pressable>
        ))}
      </Animated.View>
    </AppModal>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    backdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0,0,0,0.4)',
    },
    sheet: {
      position: 'absolute',
      left: spacing.lg,
      right: spacing.lg,
      bottom: spacing['2xl'],
      borderRadius: radius.xl,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      paddingVertical: spacing.sm,
      overflow: 'hidden',
    },
    handle: {
      alignSelf: 'center',
      width: 36,
      height: 4,
      borderRadius: 2,
      backgroundColor: colors.border.subtle,
      marginBottom: spacing.sm,
    },
    item: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
    },
    itemPressed: {
      backgroundColor: colors.surface.pressed,
    },
    itemLabel: {
      ...typography.body,
      fontFamily: fonts.medium,
      color: colors.text.primary,
    },
    destructive: {
      color: colors.semantic.error,
    },
  });
}
