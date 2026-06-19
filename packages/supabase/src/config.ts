/** Supabase configuration — read from public env vars (client-safe). */
export interface SupabasePublicConfig {
  url: string;
  anonKey: string;
}

export function getSupabasePublicConfig(env: Record<string, string | undefined>): SupabasePublicConfig | null {
  const url = env.EXPO_PUBLIC_SUPABASE_URL ?? env.NEXT_PUBLIC_SUPABASE_URL ?? env.SUPABASE_URL;
  const anonKey =
    env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    env.EXPO_PUBLIC_SUPABASE_ANON_KEY ??
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    env.SUPABASE_ANON_KEY;

  if (!url?.trim() || !anonKey?.trim()) return null;
  return { url: url.trim(), anonKey: anonKey.trim() };
}

export function isSupabaseConfigured(env: Record<string, string | undefined>): boolean {
  return getSupabasePublicConfig(env) !== null;
}

/** Storage bucket names — must match supabase/migrations storage setup. */
export const SUPABASE_BUCKETS = {
  avatars: 'avatars',
  covers: 'covers',
  videos: 'videos',
  attachments: 'attachments',
} as const;

export type SupabaseBucket = (typeof SUPABASE_BUCKETS)[keyof typeof SUPABASE_BUCKETS];

/** Max upload sizes (bytes). */
export const SUPABASE_UPLOAD_LIMITS = {
  avatar: 5 * 1024 * 1024,
  cover: 8 * 1024 * 1024,
  video: 200 * 1024 * 1024,
  attachment: 25 * 1024 * 1024,
} as const;

/** Allowed MIME types per bucket. */
export const SUPABASE_MIME_ALLOWLIST: Record<SupabaseBucket, readonly string[]> = {
  avatars: ['image/jpeg', 'image/png', 'image/webp'],
  covers: ['image/jpeg', 'image/png', 'image/webp'],
  videos: ['video/mp4', 'video/quicktime', 'video/webm'],
  attachments: ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'],
};
