import type { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';
import { useDesktopLayout } from '@shared/hooks/useDesktopLayout';

export interface DesktopShellProps {
  sidebar: ReactNode;
  children: ReactNode;
}

/** Web desktop: sidebar + main column. Mobile/native: children only. */
export function DesktopShell({ sidebar, children }: DesktopShellProps) {
  const isDesktop = useDesktopLayout();

  if (!isDesktop) {
    return <>{children}</>;
  }

  return (
    <View style={styles.row}>
      {sidebar}
      <View style={styles.main}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flex: 1,
    flexDirection: 'row',
  },
  main: {
    flex: 1,
    minWidth: 0,
  },
});
