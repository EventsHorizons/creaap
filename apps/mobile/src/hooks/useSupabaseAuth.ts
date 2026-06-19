import { useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { isSupabaseAuthActive } from '@/lib/supabase/authMode';
import { onSupabaseAuthStateChange } from '@/lib/supabase/auth';

/** Keeps Zustand auth in sync with Supabase session changes. */
export function useSupabaseAuthListener() {
  const hydrate = useAuthStore((s) => s.hydrate);
  const logout = useAuthStore((s) => s.logout);

  useEffect(() => {
    let unsub: (() => void) | undefined;
    let cancelled = false;

    void isSupabaseAuthActive().then((active) => {
      if (cancelled || !active) return;

      unsub = onSupabaseAuthStateChange((event, hasSession) => {
        // INITIAL_SESSION fires on mount — hydrate() in _layout already handles startup.
        if (event === 'INITIAL_SESSION') return;

        if (event === 'SIGNED_OUT') {
          logout().catch(() => undefined);
          return;
        }
        if ((event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') && hasSession) {
          hydrate().catch(() => undefined);
        }
      });
    });

    return () => {
      cancelled = true;
      unsub?.();
    };
  }, [hydrate, logout]);
}
