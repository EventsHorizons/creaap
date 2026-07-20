import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import { layout, typography, hairlineWidth } from '@design-system/theme';
import type { SemanticTheme } from '@design-system/theme/palettes';

export interface HeaderProps {
  title: string;
  subtitle?: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
  bordered?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * Editorial top bar — strong title hierarchy, hairline only when needed.
 */
export function Header({ title, subtitle, left, right, bordered = true, style }: HeaderProps) {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={[styles.wrap, bordered && styles.bordered, style]}>
      <View style={styles.row}>
        <View style={styles.leading}>{left}</View>
        <View style={styles.titleBlock}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          {subtitle ? (
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        <View style={styles.trailing}>{right}</View>
      </View>
    </View>
  );
}

function createStyles(theme: SemanticTheme) {
  return StyleSheet.create({
    wrap: {
      paddingHorizontal: layout.space.lg,
      paddingVertical: layout.space.sm,
      backgroundColor: 'transparent',
    },
    bordered: {
      borderBottomWidth: hairlineWidth,
      borderBottomColor: theme.hairlineGlass,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      minHeight: 44,
      gap: layout.space.sm,
    },
    leading: {
      flexShrink: 0,
    },
    titleBlock: {
      flex: 1,
      justifyContent: 'center',
      minWidth: 0,
      gap: 2,
    },
    title: {
      ...typography.section,
      color: theme.primaryText,
    },
    subtitle: {
      ...typography.mono,
      fontSize: 11,
      color: theme.monoMetadata,
    },
    trailing: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.xs,
      flexShrink: 0,
    },
  });
}
