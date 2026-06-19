/** Supabase env check — no @supabase/supabase-js import (safe for Metro web). */
export const supabaseEnv = {
  EXPO_PUBLIC_SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
  EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  EXPO_PUBLIC_SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
};

export function isSupabaseEnabled(): boolean {
  const url = supabaseEnv.EXPO_PUBLIC_SUPABASE_URL?.trim();
  const key =
    supabaseEnv.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ??
    supabaseEnv.EXPO_PUBLIC_SUPABASE_ANON_KEY?.trim();
  return Boolean(url && key);
}
