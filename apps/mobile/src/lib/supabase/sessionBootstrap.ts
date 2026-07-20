import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { resetSupabaseClient } from '@creaap/supabase';
import { API_URL } from '@core/config/api';
import { fetchWithTimeout } from '@/lib/fetchWithTimeout';
import { isSupabaseEnabled, supabaseEnv } from './env';

const HOST_DOWN_FLAG = 'creaap_supabase_host_unreachable';

function projectRefFromUrl(url: string): string | null {
  try {
    return new URL(url).hostname.split('.')[0] || null;
  } catch {
    return null;
  }
}

function authStorageKeys(ref: string): string[] {
  return [
    `sb-${ref}-auth-token`,
    `sb-${ref}-auth-token-code-verifier`,
    `sb-${ref}-auth-token-user`,
  ];
}

export async function clearLocalSupabaseAuthStorage(): Promise<void> {
  const url = supabaseEnv.EXPO_PUBLIC_SUPABASE_URL?.trim();
  if (!url) return;
  const ref = projectRefFromUrl(url);
  if (!ref) return;

  if (Platform.OS === 'web' && typeof localStorage !== 'undefined') {
    for (const key of authStorageKeys(ref)) {
      try {
        localStorage.removeItem(key);
      } catch {
        // ignore
      }
    }
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (k?.startsWith(`sb-${ref}-`)) {
        try {
          localStorage.removeItem(k);
        } catch {
          // ignore
        }
      }
    }
    return;
  }

  for (const key of authStorageKeys(ref)) {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch {
      // ignore
    }
  }
}

/** Sync wipe used before React mounts when a previous boot marked the host down. */
export function clearLocalSupabaseAuthStorageSyncIfHostWasDown(): void {
  if (Platform.OS !== 'web' || typeof localStorage === 'undefined') return;
  if (localStorage.getItem(HOST_DOWN_FLAG) !== '1') return;
  const url = supabaseEnv.EXPO_PUBLIC_SUPABASE_URL?.trim();
  if (!url) return;
  const ref = projectRefFromUrl(url);
  if (!ref) return;
  for (const key of authStorageKeys(ref)) {
    try {
      localStorage.removeItem(key);
    } catch {
      // ignore
    }
  }
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const k = localStorage.key(i);
    if (k?.startsWith(`sb-${ref}-`)) {
      try {
        localStorage.removeItem(k);
      } catch {
        // ignore
      }
    }
  }
}

/**
 * Probe via Nest API — never call Supabase Auth /health from the browser (CORS).
 */
export async function probeSupabaseAuthHost(timeoutMs = 5000): Promise<boolean> {
  if (!isSupabaseEnabled()) return false;
  try {
    const res = await fetchWithTimeout(`${API_URL}/auth/supabase/status`, undefined, timeoutMs);
    if (!res.ok) return false;
    const data = (await res.json()) as { enabled?: boolean; reachable?: boolean };
    if (typeof data.reachable === 'boolean') return data.reachable;
    return Boolean(data.enabled);
  } catch {
    return false;
  }
}

let bootPromise: Promise<{ reachable: boolean }> | null = null;

function setHostDownFlag(down: boolean) {
  if (Platform.OS !== 'web' || typeof localStorage === 'undefined') return;
  try {
    if (down) localStorage.setItem(HOST_DOWN_FLAG, '1');
    else localStorage.removeItem(HOST_DOWN_FLAG);
  } catch {
    // ignore
  }
}

/**
 * Call once at app boot before getSupabase()/hydrate.
 * Clears stale refresh tokens when Auth host is unreachable.
 */
export function ensureSupabaseBootstrapped(): Promise<{ reachable: boolean }> {
  if (!bootPromise) {
    bootPromise = (async () => {
      if (!isSupabaseEnabled()) return { reachable: false };

      const reachable = await probeSupabaseAuthHost();
      if (!reachable) {
        await clearLocalSupabaseAuthStorage();
        setHostDownFlag(true);
      } else {
        setHostDownFlag(false);
      }
      resetSupabaseClient();
      return { reachable };
    })();
  }
  return bootPromise;
}

/** After a successful API login — re-enable client Auth even if boot probe was stale. */
export function markSupabaseHostReachable(): void {
  setHostDownFlag(false);
  bootPromise = Promise.resolve({ reachable: true });
  resetSupabaseClient();
}

/** Force a fresh probe (e.g. retry after restoring the project). */
export function resetSupabaseBootstrap(): void {
  bootPromise = null;
  resetSupabaseClient();
}

/** @deprecated use ensureSupabaseBootstrapped */
export async function bootstrapSupabaseSession(): Promise<{ reachable: boolean }> {
  return ensureSupabaseBootstrapped();
}
