import React, { useMemo, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  TouchableWithoutFeedback,
  ActivityIndicator,
} from 'react-native';
import { AppModal } from '@design-system/components/AppModal';
import Animated from 'react-native-reanimated';
import { useModalEntering } from '@design-system/a11y/entering-motion';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, hairlineWidth, fonts, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { IconButton } from '@design-system/components/IconButton';
import { AppIcon, TabIcons } from '@design-system/icons';
import { useReport } from '@features/trust/infrastructure/queries/useTrust';
import type { ReportReason, ReportTargetType } from '@creaap/types';

const REASONS: { id: ReportReason; label: string; hint: string }[] = [
  { id: 'SPAM', label: 'Spam', hint: 'Contenido repetitivo o engañoso' },
  { id: 'HARASSMENT', label: 'Acoso', hint: 'Comportamiento hostil o amenazante' },
  { id: 'INAPPROPRIATE', label: 'Inapropiado', hint: 'Contenido ofensivo o no apto' },
  { id: 'COPYRIGHT', label: 'Derechos de autor', hint: 'Uso no autorizado de obra ajena' },
  { id: 'OTHER', label: 'Otro', hint: 'Describe el problema abajo' },
];

interface ReportSheetProps {
  visible: boolean;
  targetType: ReportTargetType;
  targetId: string;
  targetLabel?: string;
  onClose: () => void;
}

export function ReportSheet({
  visible,
  targetType,
  targetId,
  targetLabel,
  onClose,
}: ReportSheetProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [reason, setReason] = useState<ReportReason | null>(null);
  const [details, setDetails] = useState('');
  const report = useReport();
  const modalEntering = useModalEntering();

  const handleSubmit = useCallback(() => {
    if (!reason || report.isPending) return;
    report.mutate(
      {
        targetType,
        targetId,
        reason,
        details: details.trim() || undefined,
      },
      {
        onSuccess: () => {
          setReason(null);
          setDetails('');
          onClose();
        },
      },
    );
  }, [reason, details, report, targetType, targetId, onClose]);

  const handleClose = useCallback(() => {
    setReason(null);
    setDetails('');
    onClose();
  }, [onClose]);

  return (
    <AppModal visible={visible} transparent animationType="none" onRequestClose={handleClose}>
      <TouchableWithoutFeedback onPress={handleClose}>
        <Animated.View entering={modalEntering.backdrop} style={styles.backdrop} />
      </TouchableWithoutFeedback>
      <Animated.View entering={modalEntering.sheet} style={styles.sheet}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.title}>Reportar</Text>
            {targetLabel ? (
              <Text style={styles.subtitle} numberOfLines={1}>
                {targetLabel}
              </Text>
            ) : null}
          </View>
          <IconButton onPress={handleClose} accessibilityLabel="Cerrar">
            <AppIcon name={TabIcons.close} size={18} />
          </IconButton>
        </View>

        <Text style={styles.intro}>
          Tu reporte es confidencial. Lo revisaremos según nuestras normas comunitarias.
        </Text>

        <View style={styles.reasons}>
          {REASONS.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => setReason(item.id)}
              style={[styles.reasonRow, reason === item.id && styles.reasonRowActive]}
              accessibilityRole="radio"
              accessibilityState={{ selected: reason === item.id }}
            >
              <View style={styles.reasonText}>
                <Text style={styles.reasonLabel}>{item.label}</Text>
                <Text style={styles.reasonHint}>{item.hint}</Text>
              </View>
              {reason === item.id ? (
                <AppIcon name="circle-check" size={18} color={colors.text.primary} />
              ) : (
                <View style={styles.radio} />
              )}
            </Pressable>
          ))}
        </View>

        <TextInput
          value={details}
          onChangeText={setDetails}
          placeholder="Detalles opcionales (máx. 500 caracteres)"
          placeholderTextColor={colors.text.tertiary}
          style={styles.input}
          multiline
          maxLength={500}
        />

        <Pressable
          onPress={handleSubmit}
          disabled={!reason || report.isPending}
          style={[styles.submit, (!reason || report.isPending) && styles.submitDisabled]}
          accessibilityRole="button"
          accessibilityLabel="Enviar reporte"
        >
          {report.isPending ? (
            <ActivityIndicator color={colors.text.inverse} />
          ) : (
            <Text style={styles.submitText}>Enviar reporte</Text>
          )}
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
      padding: layout.space.lg,
      gap: layout.space.md,
      maxHeight: '85%',
    },
    header: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
    },
    headerText: { flex: 1, marginRight: layout.space.sm },
    title: { ...typography.h3, color: colors.text.primary },
    subtitle: { ...typography.caption, color: colors.text.secondary, marginTop: 2 },
    intro: {
      ...typography.body,
      fontSize: 14,
      color: colors.text.secondary,
      lineHeight: 20,
    },
    reasons: { gap: layout.space.xs },
    reasonRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.md,
      paddingVertical: layout.space.sm,
      paddingHorizontal: layout.space.md,
      borderRadius: layout.radius.md,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    reasonRowActive: {
      borderColor: colors.border.strong,
      backgroundColor: colors.bg.primary,
    },
    reasonText: { flex: 1 },
    reasonLabel: {
      ...typography.bodyMedium,
      fontSize: 14,
      color: colors.text.primary,
    },
    reasonHint: {
      ...typography.caption,
      color: colors.text.tertiary,
      marginTop: 1,
    },
    radio: {
      width: 18,
      height: 18,
      borderRadius: 9,
      borderWidth: hairlineWidth,
      borderColor: colors.border.strong,
    },
    input: {
      minHeight: 72,
      ...typography.body,
      fontSize: 14,
      color: colors.text.primary,
      padding: layout.space.md,
      borderRadius: layout.radius.md,
      backgroundColor: colors.bg.primary,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      textAlignVertical: 'top',
    },
    submit: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: layout.space.md,
      borderRadius: layout.radius.md,
      backgroundColor: colors.text.primary,
    },
    submitDisabled: { opacity: 0.45 },
    submitText: {
      ...typography.bodyMedium,
      fontFamily: fonts.sansSemiBold,
      color: colors.text.inverse,
    },
  });
}
