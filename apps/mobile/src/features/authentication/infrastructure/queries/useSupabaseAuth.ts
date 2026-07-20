import { useEffect } from 'react';
import { useAuthStore } from '@features/authentication/infrastructure/state/authStore';
import { clearTokens } from '@core/api/api';
import { isSupabaseAuthActive } from '@/lib/supabase/authMode';
import { onSupabaseAuthStateChange } from '@/lib/supabase/auth';
import { ensureSupabaseBootstrapped } from '@/lib/supabase/sessionBootstrap';
import { refreshSupabaseHostStatus } from '@/lib/supabase/client';

/** Keeps Zustand auth in sync with Supabase session changes. */
export function useSupabaseAuthListener() {
  const hydrate = useAuthStore((s) => s.hydrate);

  useEffect(() => {
    let unsub: (() => void) | undefined;
    let cancelled = false;

    void (async () => {
      const { reachable } = await ensureSupabaseBootstrapped();
      if (cancelled || !reachable) return;
      await refreshSupabaseHostStatus();
      if (cancelled) return;

      const active = await isSupabaseAuthActive();
      if (cancelled || !active) return;

      unsub = onSupabaseAuthStateChange((event, hasSession) => {
        if (event === 'INITIAL_SESSION') return;

        if (event === 'SIGNED_OUT') {
          // Do not call full logout() — that re-enters signOut and can hang.
          if (useAuthStore.getState().user) {
            void clearTokens();
            useAuthStore.setState({ user: null, onboardingCompleted: false });
          }
          return;
        }
        if ((event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') && hasSession) {
          hydrate().catch(() => undefined);
        }
      });
    })();

    return () => {
      cancelled = true;
      unsub?.();
    };
  }, [hydrate]);
}
