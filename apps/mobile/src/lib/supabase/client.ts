import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { getSupabaseClient } from '@creaap/supabase';
import { supabaseEnv } from './env';
import {
  clearLocalSupabaseAuthStorageSyncIfHostWasDown,
  ensureSupabaseBootstrapped,
  markSupabaseHostReachable,
} from './sessionBootstrap';

// Prevent GoTrue refresh loops on web reload when last boot marked host down.
clearLocalSupabaseAuthStorageSyncIfHostWasDown();

const supabaseStorage = {
  getItem: async (key: string) => {
    if (Platform.OS === 'web') {
      return localStorage.getItem(key);
    }
    return SecureStore.getItemAsync(key);
  },
  setItem: async (key: string, value: string) => {
    if (Platform.OS === 'web') {
      localStorage.setItem(key, value);
      return;
    }
    await SecureStore.setItemAsync(key, value);
  },
  removeItem: async (key: string) => {
    if (Platform.OS === 'web') {
      localStorage.removeItem(key);
      return;
    }
    await SecureStore.deleteItemAsync(key);
  },
};

let authHostReachable: boolean | null = null;

export async function refreshSupabaseHostStatus(): Promise<boolean> {
  const { reachable } = await ensureSupabaseBootstrapped();
  authHostReachable = reachable;
  return reachable;
}

/** Call after Nest login succeeds so setSession uses a live client. */
export function unlockSupabaseHostAfterLogin(): void {
  authHostReachable = true;
  markSupabaseHostReachable();
}

export function getSupabase() {
  const autoRefresh = authHostReachable !== false;
  const client = getSupabaseClient(supabaseEnv, {
    storage: supabaseStorage,
    detectSessionInUrl: Platform.OS === 'web',
    autoRefreshToken: autoRefresh,
  });
  if (!client) {
    throw new Error(
      'Supabase is not configured. Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY.',
    );
  }
  return client;
}

export async function supabaseGetAccessToken(): Promise<string | null> {
  const { data } = await getSupabase().auth.getSession();
  return data.session?.access_token ?? null;
}
