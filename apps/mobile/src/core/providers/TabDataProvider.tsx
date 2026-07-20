import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useIsFocused } from '@react-navigation/native';
import { useNotifications } from '@features/notifications/infrastructure/queries/useNotifications';
import { useSupabaseRealtime } from '@core/providers/useSupabaseRealtime';

type TabDataContextValue = {
  unreadNotifications: number;
};

const TabDataContext = createContext<TabDataContextValue>({ unreadNotifications: 0 });

/** Single notifications subscription + Supabase Realtime when enabled. */
export function TabDataProvider({ children }: { children: ReactNode }) {
  const isFocused = useIsFocused();
  const { data } = useNotifications(isFocused);

  useSupabaseRealtime();

  const value = useMemo(
    () => ({
      unreadNotifications: data?.filter((n) => !n.readAt).length ?? 0,
    }),
    [data],
  );

  return <TabDataContext.Provider value={value}>{children}</TabDataContext.Provider>;
}

export function useTabUnreadNotifications(): number {
  return useContext(TabDataContext).unreadNotifications;
}
