import { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, fonts, hairlineWidth, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { AppIcon } from '@design-system/icons';

export interface ConfirmSummaryItem {
  label: string;
  value: string;
  onEdit: () => void;
}

interface RegisterConfirmSummaryProps {
  avatarUri?: string | null;
  displayName: string;
  username: string;
  accountTypeLabel: string;
  contentPreview: string;
  items: ConfirmSummaryItem[];
}

export function RegisterConfirmSummary({
  avatarUri,
  displayName,
  username,
  accountTypeLabel,
  contentPreview,
  items,
}: RegisterConfirmSummaryProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.wrap}>
      <View style={styles.heroCard}>
        {avatarUri ? (
          <Image source={{ uri: avatarUri }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarFallback]}>
            <AppIcon name="user" size={28} color={colors.text.muted} />
          </View>
        )}
        <View style={styles.heroText}>
          <Text style={styles.name}>{displayName || 'Tu nombre'}</Text>
          <Text style={styles.handle}>@{username || 'usuario'}</Text>
          <Text style={styles.type}>{accountTypeLabel}</Text>
        </View>
      </View>

      <View style={styles.previewCard}>
        <Text style={styles.previewLabel}>Tu experiencia</Text>
        <Text style={styles.previewText}>{contentPreview}</Text>
      </View>

      <View style={styles.list}>
        {items.map((item) => (
          <View key={item.label} style={styles.row}>
            <View style={styles.rowText}>
              <Text style={styles.rowLabel}>{item.label}</Text>
              <Text style={styles.rowValue}>{item.value}</Text>
            </View>
            <Pressable
              onPress={item.onEdit}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel={`Editar ${item.label}`}
            >
              <Text style={styles.edit}>Editar</Text>
            </Pressable>
          </View>
        ))}
      </View>

      <Text style={styles.note}>
        Al entrar verás creativos y obra según tu estilo. Puedes cambiarlo cuando quieras en ajustes.
      </Text>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: { gap: layout.space.md },
    heroCard: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.md,
      padding: layout.space.lg,
      borderRadius: layout.radius.md,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    avatar: {
      width: 64,
      height: 64,
      borderRadius: layout.radius.pill,
    },
    avatarFallback: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.bg.secondary,
    },
    heroText: { flex: 1, gap: 2 },
    name: {
      ...typography.h3,
      color: colors.text.primary,
    },
    handle: {
      ...typography.caption,
      color: colors.text.muted,
    },
    type: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.secondary,
      marginTop: 2,
    },
    previewCard: {
      padding: layout.space.lg,
      borderRadius: layout.radius.md,
      backgroundColor: colors.bg.secondary,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      gap: layout.space.xs,
    },
    previewLabel: {
      ...typography.label,
      color: colors.text.muted,
    },
    previewText: {
      ...typography.body,
      color: colors.text.primary,
      lineHeight: 22,
    },
    list: { gap: 0 },
    row: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: layout.space.md,
      paddingVertical: layout.space.sm,
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
    },
    rowText: { flex: 1, gap: 2 },
    rowLabel: { ...typography.caption, color: colors.text.muted },
    rowValue: { ...typography.body, color: colors.text.primary },
    edit: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.secondary,
    },
    note: {
      ...typography.caption,
      color: colors.text.muted,
      textAlign: 'center',
      lineHeight: 18,
      marginTop: layout.space.sm,
    },
  });
}
