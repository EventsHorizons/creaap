import React, { useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { AppModal } from '@/components/ui/AppModal';
import { Button } from '@/components/ui/Button';
import { CursorIcon } from '@/components/icons';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, hairlineWidth } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';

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

  return (
    <AppModal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={loading ? undefined : onClose}>
        <Animated.View entering={FadeIn.duration(180)} style={styles.backdrop} />
      </TouchableWithoutFeedback>

      <Animated.View entering={SlideInDown.duration(260)} style={styles.sheet}>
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
            variant="dark"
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
      backgroundColor: 'rgba(0,0,0,0.45)',
    },
    sheet: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: colors.bg.elevated,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      paddingHorizontal: spacing.xl,
      paddingTop: spacing.md,
      paddingBottom: spacing['2xl'],
      borderTopWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      gap: spacing.md,
    },
    handle: {
      alignSelf: 'center',
      width: 36,
      height: 4,
      borderRadius: 2,
      backgroundColor: colors.border.default,
      marginBottom: spacing.sm,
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
      gap: spacing.sm,
      marginTop: spacing.sm,
    },
    cancel: {
      alignItems: 'center',
      paddingVertical: spacing.md,
    },
    cancelText: {
      ...typography.bodyMedium,
      color: colors.text.secondary,
    },
  });
}
