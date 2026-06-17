import React, { useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, Pressable, TouchableWithoutFeedback, Alert } from 'react-native';
import { AppModal } from '@/components/ui/AppModal';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, radius, hairlineWidth } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { AppIcon } from '@/components/ui/Icon';

interface ProfileTrustMenuProps {
  visible: boolean;
  displayName: string;
  onClose: () => void;
  onReport: () => void;
  onBlock: () => void;
}

export function ProfileTrustMenu({
  visible,
  displayName,
  onClose,
  onReport,
  onBlock,
}: ProfileTrustMenuProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const confirmBlock = useCallback(() => {
    Alert.alert(
      'Bloquear usuario',
      `${displayName} no podrá ver tu perfil ni contactarte. ¿Continuar?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Bloquear',
          style: 'destructive',
          onPress: () => {
            onClose();
            onBlock();
          },
        },
      ],
    );
  }, [displayName, onBlock, onClose]);

  return (
    <AppModal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View entering={FadeIn.duration(180)} style={styles.backdrop} />
      </TouchableWithoutFeedback>
      <Animated.View entering={SlideInDown.duration(220)} style={styles.sheet}>
        <Pressable
          style={styles.option}
          onPress={() => {
            onClose();
            onReport();
          }}
        >
          <AppIcon name="shield" size={18} color={colors.text.primary} />
          <Text style={styles.optionText}>Reportar perfil</Text>
        </Pressable>
        <Pressable style={[styles.option, styles.optionDanger]} onPress={confirmBlock}>
          <AppIcon name="lock" size={18} color={colors.text.primary} />
          <Text style={styles.optionText}>Bloquear usuario</Text>
        </Pressable>
        <Pressable style={styles.cancel} onPress={onClose}>
          <Text style={styles.cancelText}>Cancelar</Text>
        </Pressable>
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
      borderRadius: radius['2xl'],
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      overflow: 'hidden',
    },
    option: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingVertical: spacing.lg,
      paddingHorizontal: spacing.lg,
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
    },
    optionDanger: {},
    optionText: {
      ...typography.bodyMedium,
      color: colors.text.primary,
    },
    cancel: {
      alignItems: 'center',
      paddingVertical: spacing.lg,
    },
    cancelText: {
      ...typography.bodyMedium,
      color: colors.text.secondary,
    },
  });
}
