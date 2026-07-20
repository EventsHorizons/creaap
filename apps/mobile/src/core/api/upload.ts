import { Platform } from 'react-native';
import { API_URL } from '../config/api';
import { getAccessToken, getRefreshToken, setTokens, clearTokens } from './api';
import { refreshSupabaseSession } from './supabaseSession';
import { isSupabaseAuthActive } from '../../lib/supabase/authMode';

async function refreshLegacyAccessToken(): Promise<string | null> {
  const refreshToken = await getRefreshToken();
  if (!refreshToken) return null;

  const res = await fetch(`${API_URL}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });

  if (!res.ok) {
    await clearTokens();
    return null;
  }

  const data = await res.json();
  await setTokens(data.accessToken, data.refreshToken);
  return data.accessToken;
}

const EXT_BY_TYPE: Record<'IMAGE' | 'VIDEO' | 'AUDIO', string> = {
  IMAGE: '.jpg',
  VIDEO: '.mp4',
  AUDIO: '.mp3',
};

const MIME_BY_EXT: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  mp4: 'video/mp4',
  mov: 'video/quicktime',
  webm: 'video/webm',
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  m4a: 'audio/mp4',
};

function resolveFilename(uri: string, type: 'IMAGE' | 'VIDEO' | 'AUDIO'): string {
  const segment = uri.split('/').pop()?.split('?')[0] ?? '';
  const hasExt = segment.includes('.') && !segment.startsWith('blob:') && segment.length < 120;
  if (hasExt) return segment;

  const fromUri = segment.match(/\.(jpe?g|png|webp|gif|mp4|mov|webm|mp3|wav|m4a)$/i);
  if (fromUri) return `upload${fromUri[0]}`;

  return `upload_${Date.now()}${EXT_BY_TYPE[type]}`;
}

function resolveMime(filename: string, type: 'IMAGE' | 'VIDEO' | 'AUDIO'): string {
  const ext = filename.split('.').pop()?.toLowerCase() ?? '';
  if (MIME_BY_EXT[ext]) return MIME_BY_EXT[ext];
  if (type === 'VIDEO') return 'video/mp4';
  if (type === 'AUDIO') return 'audio/mpeg';
  return 'image/jpeg';
}

/** Builds multipart body — web needs real File/Blob, RN uses { uri, name, type }. */
async function buildUploadFormData(
  uri: string,
  type: 'IMAGE' | 'VIDEO' | 'AUDIO',
): Promise<FormData> {
  const filename = resolveFilename(uri, type);
  const mime = resolveMime(filename, type);
  const formData = new FormData();
  formData.append('type', type);

  if (Platform.OS === 'web') {
    const response = await fetch(uri);
    if (!response.ok) {
      throw new Error('No se pudo leer el archivo seleccionado');
    }
    const blob = await response.blob();
    const finalMime =
      blob.type && blob.type !== 'application/octet-stream' ? blob.type : mime;
    formData.append('file', new File([blob], filename, { type: finalMime }));
    return formData;
  }

  formData.append(
    'file',
    {
      uri,
      name: filename,
      type: mime,
    } as unknown as Blob,
  );
  return formData;
}

async function parseUploadError(res: Response): Promise<string> {
  const err = (await res.json().catch(() => ({}))) as { message?: string | string[] };
  return Array.isArray(err.message) ? err.message.join(', ') : err.message ?? 'Upload failed';
}

export async function uploadMedia(
  uri: string,
  type: 'IMAGE' | 'VIDEO' | 'AUDIO' = 'IMAGE',
  options?: { retry?: boolean; onProgress?: (pct: number) => void },
): Promise<{ url: string; id: string }> {
  const retry = options?.retry ?? true;
  const token = await getAccessToken();
  const formData = await buildUploadFormData(uri, type);

  if (options?.onProgress) {
    return uploadWithProgress(
      `${API_URL}/media/upload`,
      formData,
      token,
      uri,
      type,
      retry,
      options.onProgress,
    );
  }

  const res = await fetch(`${API_URL}/media/upload`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });

  if (res.status === 401 && retry) {
    if (await isSupabaseAuthActive()) {
      const supabaseRefreshed = await refreshSupabaseSession();
      if (supabaseRefreshed) {
        return uploadMedia(uri, type, { ...options, retry: false });
      }
      const legacyRefreshed = await refreshLegacyAccessToken();
      if (legacyRefreshed) {
        return uploadMedia(uri, type, { ...options, retry: false });
      }
    } else if (await refreshLegacyAccessToken()) {
      return uploadMedia(uri, type, { ...options, retry: false });
    }
  }

  if (!res.ok) {
    throw new Error(await parseUploadError(res));
  }

  return res.json();
}

function uploadWithProgress(
  url: string,
  formData: FormData,
  token: string | null,
  uri: string,
  type: 'IMAGE' | 'VIDEO' | 'AUDIO',
  retry: boolean,
  onProgress: (pct: number) => void,
): Promise<{ url: string; id: string }> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', url);
    if (token) xhr.setRequestHeader('Authorization', `Bearer ${token}`);
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          resolve(JSON.parse(xhr.responseText));
        } catch {
          reject(new Error('Respuesta inválida del servidor'));
        }
        return;
      }
      if (xhr.status === 401 && retry) {
        void (async () => {
          if (await isSupabaseAuthActive()) {
            await refreshSupabaseSession();
          } else {
            await refreshLegacyAccessToken();
          }
          try {
            const result = await uploadMedia(uri, type, { retry: false, onProgress });
            resolve(result);
          } catch (e) {
            reject(e instanceof Error ? e : new Error('Upload failed'));
          }
        })();
        return;
      }
      try {
        const err = JSON.parse(xhr.responseText) as { message?: string | string[] };
        const message = Array.isArray(err.message) ? err.message.join(', ') : err.message ?? 'Upload failed';
        reject(new Error(message));
      } catch {
        reject(new Error('No se pudo subir el archivo'));
      }
    };
    xhr.onerror = () => reject(new Error('Error de red al subir'));
    xhr.send(formData);
  });
}
