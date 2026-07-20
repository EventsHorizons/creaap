import React, { useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import Animated from 'react-native-reanimated';
import { useModalEntering } from '@design-system/a11y/entering-motion';
import { AppModal } from '@design-system/components/AppModal';
import { Button } from '@design-system/components/Button';
import { CursorIcon } from '@design-system/icons';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, hairlineWidth, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';

type Props = {
  visible: boolean;
  displayName: string;
  loading?: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export function CollaborateRequestSheet({
  visible,
  displayName,
  loading,
  onClose,
  onConfirm,
}: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const modalEntering = useModalEntering({ sheetDuration: 260 });

  return (
    <AppModal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={loading ? undefined : onClose}>
        <Animated.View entering={modalEntering.backdrop} style={styles.backdrop} />
      </TouchableWithoutFeedback>

      <Animated.View entering={modalEntering.sheet} style={styles.sheet}>
        <View style={styles.handle} />

        <View style={styles.iconWrap}>
          <CursorIcon name="handshake" size={22} strokeWidth={1.5} color={colors.text.primary} />
        </View>

        <Text style={styles.title}>Proponer colaboración</Text>
        <Text style={styles.subtitle}>
          Enviarás una solicitud a {displayName}. Aparecerá en Colaboraciones y podrán aceptarla o
          responder por mensaje.
        </Text>

        <View style={styles.actions}>
          <Button
            title={loading ? 'Enviando…' : 'Enviar propuesta'}
            onPress={onConfirm}
            loading={loading}
            disabled={loading}
            variant="primary"
          />
          <TouchableWithoutFeedback onPress={loading ? undefined : onClose} accessibilityRole="button">
            <View style={styles.cancel}>
              <Text style={styles.cancelText}>Cancelar</Text>
            </View>
          </TouchableWithoutFeedback>
        </View>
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
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: colors.bg.elevated,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      paddingHorizontal: layout.space.xl,
      paddingTop: layout.space.md,
      paddingBottom: layout.space['2xl'],
      borderTopWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      gap: layout.space.md,
    },
    handle: {
      alignSelf: 'center',
      width: 36,
      height: 4,
      borderRadius: 2,
      backgroundColor: colors.border.default,
      marginBottom: layout.space.sm,
    },
    iconWrap: {
      alignSelf: 'center',
      width: 48,
      height: 48,
      borderRadius: 24,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.bg.secondary,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    title: {
      ...typography.h2,
      color: colors.text.primary,
      textAlign: 'center',
    },
    subtitle: {
      ...typography.body,
      color: colors.text.secondary,
      textAlign: 'center',
      lineHeight: 22,
    },
    actions: {
      gap: layout.space.sm,
      marginTop: layout.space.sm,
    },
    cancel: {
      alignItems: 'center',
      paddingVertical: layout.space.md,
    },
    cancelText: {
      ...typography.bodyMedium,
      color: colors.text.secondary,
    },
  });
}
