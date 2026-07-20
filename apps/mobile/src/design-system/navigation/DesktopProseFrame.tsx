import type { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';
import { layout } from '@design-system/theme';
import { useDesktopLayout } from '@shared/hooks/useDesktopLayout';

export interface DesktopProseFrameProps {
  children: ReactNode;
}

/** Centers readable content on desktop web (680px max). No-op on mobile. */
export function DesktopProseFrame({ children }: DesktopProseFrameProps) {
  const isDesktop = useDesktopLayout();

  if (!isDesktop) {
    return <>{children}</>;
  }

  return <View style={styles.frame}>{children}</View>;
}

const styles = StyleSheet.create({
  frame: {
    width: '100%',
    maxWidth: layout.shell.contentMaxWidth,
    alignSelf: 'center',
    paddingHorizontal: layout.space.xl,
  },
});
