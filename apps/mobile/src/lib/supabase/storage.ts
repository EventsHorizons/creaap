import {
  SUPABASE_BUCKETS,
  SUPABASE_MIME_ALLOWLIST,
  SUPABASE_UPLOAD_LIMITS,
  type SupabaseBucket,
} from './constants';
import { isSupabaseEnabled } from './env';

export type UploadInput = {
  bucket: SupabaseBucket;
  userId: string;
  fileUri: string;
  fileName: string;
  mimeType: string;
};

function getClientModule() {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  return require('./client') as typeof import('./client');
}

function maxBytesForBucket(bucket: SupabaseBucket): number {
  switch (bucket) {
    case SUPABASE_BUCKETS.avatars:
      return SUPABASE_UPLOAD_LIMITS.avatar;
    case SUPABASE_BUCKETS.covers:
      return SUPABASE_UPLOAD_LIMITS.cover;
    case SUPABASE_BUCKETS.videos:
      return SUPABASE_UPLOAD_LIMITS.video;
    default:
      return SUPABASE_UPLOAD_LIMITS.attachment;
  }
}

function assertMimeAllowed(bucket: SupabaseBucket, mimeType: string) {
  const allowed = SUPABASE_MIME_ALLOWLIST[bucket];
  if (!allowed.includes(mimeType)) {
    throw new Error(`Tipo de archivo no permitido para ${bucket}`);
  }
}

async function uriToBlob(uri: string): Promise<Blob> {
  const res = await fetch(uri);
  return res.blob();
}

export async function uploadToSupabaseStorage(input: UploadInput): Promise<string> {
  if (!isSupabaseEnabled()) {
    throw new Error('Supabase Storage no está configurado');
  }

  assertMimeAllowed(input.bucket, input.mimeType);
  const blob = await uriToBlob(input.fileUri);
  if (blob.size > maxBytesForBucket(input.bucket)) {
    throw new Error('Archivo demasiado grande');
  }

  const path = `${input.userId}/${Date.now()}-${input.fileName}`;
  const { getSupabase } = getClientModule();
  const supabase = getSupabase();
  const { error } = await supabase.storage.from(input.bucket).upload(path, blob, {
    contentType: input.mimeType,
    upsert: true,
  });

  if (error) throw error;

  const isPublicBucket =
    input.bucket === SUPABASE_BUCKETS.avatars || input.bucket === SUPABASE_BUCKETS.covers;

  if (isPublicBucket) {
    const { data } = supabase.storage.from(input.bucket).getPublicUrl(path);
    return data.publicUrl;
  }

  const { data: signed, error: signError } = await supabase.storage
    .from(input.bucket)
    .createSignedUrl(path, 60 * 60);

  if (signError || !signed?.signedUrl) {
    throw signError ?? new Error('No se pudo obtener URL del archivo');
  }

  return signed.signedUrl;
}

export async function deleteFromSupabaseStorage(bucket: SupabaseBucket, path: string) {
  if (!isSupabaseEnabled()) return;
  const { getSupabase } = getClientModule();
  const { error } = await getSupabase().storage.from(bucket).remove([path]);
  if (error) throw error;
}

export { SUPABASE_BUCKETS };
