import React from 'react';
import { View, StyleProp, ViewStyle, StyleSheet } from 'react-native';
import { useTheme } from '@/theme/ThemeContext';
import { hairlineWidth } from '@/theme';

export interface SurfaceProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  bordered?: boolean;
  raised?: boolean;
}

/** Crisp layered surface — no blur, hairline separation */
export function Surface({ children, style, bordered = false, raised = false }: SurfaceProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.base,
        {
          backgroundColor: raised ? theme.glassSurface : theme.cardSurface,
          borderColor: theme.hairlineGlass,
        },
        bordered && styles.bordered,
        style,
      ]}
    >
      {children}
    </View>
  );
}

/** @deprecated Use Surface */
export function GlassSurface({
  children,
  style,
  bordered = false,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  bordered?: boolean;
  intensity?: number;
}) {
  return (
    <Surface style={style} bordered={bordered}>
      {children}
    </Surface>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
  bordered: {
    borderWidth: hairlineWidth,
  },
});
