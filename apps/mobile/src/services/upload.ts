import { API_URL } from '../config/api';
import { getAccessToken, getRefreshToken, setTokens, clearTokens } from './api';

async function refreshAccessToken(): Promise<string | null> {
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

export async function uploadMedia(
  uri: string,
  type: 'IMAGE' | 'VIDEO' | 'AUDIO' = 'IMAGE',
  retry = true,
): Promise<{ url: string; id: string }> {
  const token = await getAccessToken();

  const filename = uri.split('/').pop() ?? 'upload.jpg';
  const ext = filename.split('.').pop()?.toLowerCase();
  const mime =
    type === 'VIDEO'
      ? 'video/mp4'
      : type === 'AUDIO'
        ? 'audio/mpeg'
        : ext === 'png'
          ? 'image/png'
          : 'image/jpeg';

  const formData = new FormData();
  formData.append('file', {
    uri,
    name: filename,
    type: mime,
  } as unknown as Blob);
  formData.append('type', type);

  const res = await fetch(`${API_URL}/media/upload`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });

  if (res.status === 401 && retry) {
    const newToken = await refreshAccessToken();
    if (newToken) {
      return uploadMedia(uri, type, false);
    }
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const message = Array.isArray(err.message) ? err.message.join(', ') : err.message ?? 'Upload failed';
    throw new Error(message);
  }

  return res.json();
}
