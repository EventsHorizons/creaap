import { useEffect, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@features/authentication/infrastructure/state/authStore';
import { isSupabaseAuthActive } from '@/lib/supabase/authMode';
import { subscribeToMatches, subscribeToNotifications } from '@/lib/supabase/realtime';

type Options = {
  onNotification?: (payload: unknown) => void;
  onMatch?: (payload: unknown) => void;
};

/** Subscribes to Supabase Realtime when API Supabase JWT auth is active. */
export function useSupabaseRealtime(options: Options = {}) {
  const userId = useAuthStore((s) => s.user?.id);
  const queryClient = useQueryClient();
  const optionsRef = useRef(options);
  optionsRef.current = options;
  const [active, setActive] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void isSupabaseAuthActive().then((enabled) => {
      if (!cancelled) setActive(enabled);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!active || !userId) return;

    const unsubs = [
      subscribeToNotifications(userId, (payload) => {
        optionsRef.current.onNotification?.(payload);
        void queryClient.invalidateQueries({ queryKey: ['notifications'] });
      }),
      subscribeToMatches(userId, (payload) => {
        optionsRef.current.onMatch?.(payload);
        void queryClient.invalidateQueries({ queryKey: ['matches'] });
        void queryClient.invalidateQueries({ queryKey: ['conversations'] });
      }),
    ];

    return () => {
      unsubs.forEach((unsub) => unsub());
    };
  }, [active, userId, queryClient]);
}
