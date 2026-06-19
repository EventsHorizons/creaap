/** Storage constants — mirrored from @creaap/supabase/config for Metro compatibility. */
export const SUPABASE_BUCKETS = {
  avatars: 'avatars',
  covers: 'covers',
  videos: 'videos',
  attachments: 'attachments',
} as const;

export type SupabaseBucket = (typeof SUPABASE_BUCKETS)[keyof typeof SUPABASE_BUCKETS];

export const SUPABASE_UPLOAD_LIMITS = {
  avatar: 5 * 1024 * 1024,
  cover: 8 * 1024 * 1024,
  video: 200 * 1024 * 1024,
  attachment: 25 * 1024 * 1024,
} as const;

export const SUPABASE_MIME_ALLOWLIST: Record<SupabaseBucket, readonly string[]> = {
  avatars: ['image/jpeg', 'image/png', 'image/webp'],
  covers: ['image/jpeg', 'image/png', 'image/webp'],
  videos: ['video/mp4', 'video/quicktime', 'video/webm'],
  attachments: ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'],
};
