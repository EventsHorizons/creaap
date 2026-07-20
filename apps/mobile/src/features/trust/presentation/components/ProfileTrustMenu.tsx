import React, { useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, Pressable, TouchableWithoutFeedback, Alert } from 'react-native';
import { AppModal } from '@design-system/components/AppModal';
import Animated from 'react-native-reanimated';
import { useModalEntering } from '@design-system/a11y/entering-motion';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, hairlineWidth, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { AppIcon } from '@design-system/icons';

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
  const modalEntering = useModalEntering({ sheetDuration: 220 });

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
        <Animated.View entering={modalEntering.backdrop} style={styles.backdrop} />
      </TouchableWithoutFeedback>
      <Animated.View entering={modalEntering.sheet} style={styles.sheet}>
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
      backgroundColor: colors.bg.overlay,
    },
    sheet: {
      position: 'absolute',
      left: layout.space.lg,
      right: layout.space.lg,
      bottom: layout.space['2xl'],
      borderRadius: layout.radius.md,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      overflow: 'hidden',
    },
    option: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.md,
      paddingVertical: layout.space.lg,
      paddingHorizontal: layout.space.lg,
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
      paddingVertical: layout.space.lg,
    },
    cancelText: {
      ...typography.bodyMedium,
      color: colors.text.secondary,
    },
  });
}
