import type { ReactNode } from 'react';
import { DesktopProseFrame } from '@design-system/navigation/DesktopProseFrame';

/** Settings / legal copy — centered readable column on desktop web. */
export function SettingsContentFrame({ children }: { children: ReactNode }) {
  return <DesktopProseFrame>{children}</DesktopProseFrame>;
}
