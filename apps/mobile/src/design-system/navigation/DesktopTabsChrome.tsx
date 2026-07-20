import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { BottomTabBar } from '@design-system/components/BottomTabBar';
import { DesktopSidebar } from '@design-system/navigation/DesktopSidebar';
import { DesktopShell } from '@design-system/navigation/DesktopShell';
import { useDesktopLayout } from '@shared/hooks/useDesktopLayout';

type DesktopTabBarContextValue = {
  props: BottomTabBarProps | null;
  setProps: (props: BottomTabBarProps | null) => void;
};

const DesktopTabBarContext = createContext<DesktopTabBarContextValue | null>(null);

export function DesktopTabBarProvider({ children }: { children: ReactNode }) {
  const [props, setPropsState] = useState<BottomTabBarProps | null>(null);
  const setProps = useCallback((next: BottomTabBarProps | null) => {
    setPropsState(next);
  }, []);

  const value = useMemo(() => ({ props, setProps }), [props, setProps]);

  return <DesktopTabBarContext.Provider value={value}>{children}</DesktopTabBarContext.Provider>;
}

function useDesktopTabBarContext() {
  const ctx = useContext(DesktopTabBarContext);
  if (!ctx) {
    throw new Error('useDesktopTabBarContext must be used within DesktopTabBarProvider');
  }
  return ctx;
}

/** Bridges tab navigator state to the desktop sidebar (web ≥768px). */
export function AdaptiveTabBar(props: BottomTabBarProps) {
  const isDesktop = useDesktopLayout();
  const { setProps } = useDesktopTabBarContext();

  useLayoutEffect(() => {
    setProps(isDesktop ? props : null);
    return () => {
      if (isDesktop) setProps(null);
    };
  }, [isDesktop, props, setProps]);

  if (isDesktop) return null;
  return <BottomTabBar {...props} />;
}

function DesktopSidebarSlot() {
  const { props } = useDesktopTabBarContext();
  if (!props) return null;
  return <DesktopSidebar {...props} />;
}

export function DesktopTabsChrome({ children }: { children: ReactNode }) {
  const isDesktop = useDesktopLayout();

  if (!isDesktop) {
    return <>{children}</>;
  }

  return (
    <DesktopShell sidebar={<DesktopSidebarSlot />}>{children}</DesktopShell>
  );
}
