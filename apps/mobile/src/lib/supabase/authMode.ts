import { API_URL } from '@core/config/api';
import { fetchWithTimeout } from '@/lib/fetchWithTimeout';
import { isSupabaseEnabled as isSupabaseClientConfigured } from './env';

export { isSupabaseEnabled as isSupabaseClientConfigured } from './env';

let backendEnabled: boolean | null = null;
let statusPromise: Promise<boolean> | null = null;

/** True when mobile Supabase client AND API JWT verification are both ready. */
export async function isSupabaseAuthActive(): Promise<boolean> {
  if (!isSupabaseClientConfigured()) return false;
  if (backendEnabled === true) return true;

  if (!statusPromise) {
    statusPromise = fetchWithTimeout(`${API_URL}/auth/supabase/status`, undefined, 5_000)
      .then(async (res) => {
        if (!res.ok) return false;
        const data = (await res.json()) as { enabled?: boolean };
        return Boolean(data.enabled);
      })
      .catch(() => false)
      .then((enabled) => {
        if (enabled) backendEnabled = true;
        else statusPromise = null;
        return enabled;
      });
  }
  return statusPromise;
}

/** Prefer Supabase sign-in when the mobile client is configured (demo / Supabase mode). */
export function preferSupabaseAuth(): boolean {
  return isSupabaseClientConfigured();
}

export function resetSupabaseAuthModeCache(): void {
  backendEnabled = null;
  statusPromise = null;
}

/** Warm the status cache in parallel with other startup work. */
export function preloadSupabaseAuthStatus(): void {
  if (!isSupabaseClientConfigured()) return;
  void isSupabaseAuthActive();
}
