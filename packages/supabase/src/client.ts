import { createClient, type SupabaseClient, type SupportedStorage } from '@supabase/supabase-js';
import type { Database } from './database.types';
import { getSupabasePublicConfig, type SupabasePublicConfig } from './config';

let cachedClient: SupabaseClient<Database> | null = null;
let cachedKey: string | null = null;

export type CreaapSupabaseClient = SupabaseClient<Database>;

export function createSupabaseClient(
  config: SupabasePublicConfig,
  options?: {
    storage?: SupportedStorage;
    detectSessionInUrl?: boolean;
    /** Default true. Set false when host is unreachable to avoid refresh spam. */
    autoRefreshToken?: boolean;
    persistSession?: boolean;
  },
): CreaapSupabaseClient {
  return createClient<Database>(config.url, config.anonKey, {
    auth: {
      autoRefreshToken: options?.autoRefreshToken ?? true,
      persistSession: options?.persistSession ?? true,
      detectSessionInUrl: options?.detectSessionInUrl ?? false,
      storage: options?.storage,
    },
    realtime: {
      params: { eventsPerSecond: 10 },
    },
  });
}

/** Singleton for app runtime — pass env from Expo / Next public vars. */
export function getSupabaseClient(
  env: Record<string, string | undefined>,
  options?: Parameters<typeof createSupabaseClient>[1],
): CreaapSupabaseClient | null {
  const config = getSupabasePublicConfig(env);
  if (!config) return null;

  const key = `${config.url}:${config.anonKey}:ar=${options?.autoRefreshToken !== false}:ps=${options?.persistSession !== false}`;
  if (cachedClient && cachedKey === key) return cachedClient;

  cachedClient = createSupabaseClient(config, options);
  cachedKey = key;
  return cachedClient;
}

export function resetSupabaseClient(): void {
  cachedClient = null;
  cachedKey = null;
}
