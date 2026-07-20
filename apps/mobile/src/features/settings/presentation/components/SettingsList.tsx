import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable, Switch } from 'react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, hairlineWidth, fonts, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { AppIcon, type CursorIconName } from '@design-system/icons';
import { wrapPressForWeb } from '@shared/utils/webA11y';

interface SettingsRowProps {
  label: string;
  description?: string;
  icon?: CursorIconName;
  value?: string;
  onPress: () => void;
  destructive?: boolean;
  showChevron?: boolean;
  isLast?: boolean;
}

export function SettingsRow({
  label,
  description,
  icon,
  value,
  onPress,
  destructive,
  showChevron = true,
  isLast,
}: SettingsRowProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createRowStyles(colors), [colors]);

  return (
    <Pressable
      onPress={wrapPressForWeb(onPress)}
      style={({ pressed }) => [styles.row, !isLast && styles.rowBorder, pressed && styles.rowPressed]}
      accessibilityRole="button"
    >
      <View style={styles.left}>
        {icon ? (
          <AppIcon
            name={icon}
            size={18}
            color={destructive ? colors.semantic.error : colors.text.secondary}
          />
        ) : null}
        <View style={styles.textWrap}>
          <Text style={[styles.label, destructive && styles.destructive]}>{label}</Text>
          {description ? <Text style={styles.description}>{description}</Text> : null}
        </View>
      </View>
      <View style={styles.right}>
        {value ? <Text style={styles.value}>{value}</Text> : null}
        {showChevron ? (
          <AppIcon name="chevron-right" size={16} color={colors.text.tertiary} />
        ) : null}
      </View>
    </Pressable>
  );
}

interface SettingsToggleRowProps {
  label: string;
  description?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  isLast?: boolean;
}

export function SettingsToggleRow({
  label,
  description,
  value,
  onValueChange,
  isLast,
}: SettingsToggleRowProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createRowStyles(colors), [colors]);

  return (
    <View style={[styles.row, !isLast && styles.rowBorder]}>
      <View style={styles.left}>
        <View style={styles.textWrap}>
          <Text style={styles.label}>{label}</Text>
          {description ? <Text style={styles.description}>{description}</Text> : null}
        </View>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: colors.border.subtle, true: colors.text.primary }}
        thumbColor={colors.bg.primary}
        accessibilityLabel={label}
      />
    </View>
  );
}

interface SettingsGroupProps {
  title?: string;
  children: React.ReactNode;
}

export function SettingsGroup({ title, children }: SettingsGroupProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createGroupStyles(colors), [colors]);

  return (
    <View style={styles.wrap}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      <View style={styles.card}>{children}</View>
    </View>
  );
}

interface SettingsSectionLinkProps {
  title: string;
  subtitle?: string;
  icon: CursorIconName;
  onPress: () => void;
  isLast?: boolean;
}

export function SettingsSectionLink({
  title,
  subtitle,
  icon,
  onPress,
  isLast,
}: SettingsSectionLinkProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createLinkStyles(colors), [colors]);

  return (
    <Pressable
      onPress={wrapPressForWeb(onPress)}
      style={({ pressed }) => [styles.row, !isLast && styles.rowBorder, pressed && styles.rowPressed]}
      accessibilityRole="button"
    >
      <View style={styles.iconWrap}>
        <AppIcon name={icon} size={18} color={colors.text.primary} />
      </View>
      <View style={styles.meta}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      <AppIcon name="chevron-right" size={16} color={colors.text.tertiary} />
    </Pressable>
  );
}

interface SettingsEmptyStateProps {
  title: string;
  description: string;
}

export function SettingsEmptyState({ title, description }: SettingsEmptyStateProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createEmptyStyles(colors), [colors]);

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

function createRowStyles(colors: ColorPalette) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: layout.space.md,
      paddingHorizontal: layout.space.lg,
      minHeight: 52,
    },
    rowBorder: {
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
    },
    rowPressed: {
      backgroundColor: colors.surface.pressed,
    },
    left: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.md,
      marginRight: layout.space.sm,
    },
    right: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.xs,
    },
    textWrap: {
      flex: 1,
      gap: 2,
    },
    label: {
      ...typography.body,
      fontFamily: fonts.sansMedium,
      color: colors.text.primary,
    },
    description: {
      ...typography.caption,
      color: colors.text.secondary,
    },
    value: {
      ...typography.caption,
      color: colors.text.muted,
    },
    destructive: {
      color: colors.semantic.error,
    },
  });
}

function createGroupStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      marginBottom: layout.space.lg,
    },
    title: {
      ...typography.label,
      color: colors.text.muted,
      marginBottom: layout.space.sm,
      paddingHorizontal: layout.space.xl,
      textTransform: 'uppercase',
      letterSpacing: 0.6,
    },
    card: {
      marginHorizontal: layout.space.xl,
      borderRadius: 12,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      overflow: 'hidden',
    },
  });
}

function createLinkStyles(colors: ColorPalette) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: layout.space.md,
      paddingHorizontal: layout.space.lg,
      gap: layout.space.md,
    },
    rowBorder: {
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
    },
    rowPressed: {
      backgroundColor: colors.surface.pressed,
    },
    iconWrap: {
      width: 36,
      height: 36,
      borderRadius: 10,
      backgroundColor: colors.bg.secondary,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      alignItems: 'center',
      justifyContent: 'center',
    },
    meta: {
      flex: 1,
      gap: 2,
    },
    title: {
      ...typography.bodyMedium,
      fontFamily: fonts.sansMedium,
      color: colors.text.primary,
    },
    subtitle: {
      ...typography.caption,
      color: colors.text.secondary,
    },
  });
}

function createEmptyStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      padding: layout.space.xl,
      alignItems: 'center',
      gap: layout.space.sm,
    },
    title: {
      ...typography.bodyMedium,
      color: colors.text.primary,
      textAlign: 'center',
    },
    description: {
      ...typography.caption,
      color: colors.text.secondary,
      textAlign: 'center',
      maxWidth: 280,
    },
  });
}
