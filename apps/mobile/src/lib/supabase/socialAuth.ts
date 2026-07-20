import * as WebBrowser from 'expo-web-browser';
import { Platform } from 'react-native';
import { API_URL } from '@core/config/api';
import { fetchWithTimeout } from '@/lib/fetchWithTimeout';
import type { UserSummary } from '@creaap/types';
import { getSupabase, supabaseGetAccessToken } from './client';
import { getAuthCallbackUrl } from './authRedirect';
import { handleAuthCallbackUrl } from './authCallback';

WebBrowser.maybeCompleteAuthSession();

export type OAuthProvider = 'google' | 'apple';

function mapNetworkError(error: unknown): Error {
  const msg = error instanceof Error ? error.message : String(error);
  if (
    msg.includes('timed out') ||
    msg.includes('Network request failed') ||
    msg.includes('Failed to fetch')
  ) {
    return new Error(`Sin conexión al servidor. ¿pnpm dev:api activo? (${API_URL})`);
  }
  return error instanceof Error ? error : new Error(msg);
}

async function syncOAuthUser(
  accessToken: string,
): Promise<UserSummary & { onboardingCompleted: boolean; emailVerified?: boolean }> {
  const res = await fetchWithTimeout(`${API_URL}/auth/supabase/sync`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({}),
  });
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { message?: string | string[] };
    const message = Array.isArray(err.message) ? err.message.join(', ') : err.message ?? res.statusText;
    throw new Error(message);
  }
  return res.json();
}

/** Inicia sesión con Google o Apple vía Supabase OAuth + deep link creaap:// */
export async function signInWithOAuthProvider(
  provider: OAuthProvider,
): Promise<UserSummary & { onboardingCompleted: boolean; emailVerified?: boolean }> {
  try {
    const supabase = getSupabase();
    const redirectTo = getAuthCallbackUrl();

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo,
        skipBrowserRedirect: Platform.OS !== 'web',
      },
    });

    if (error) throw new Error(error.message);

    if (Platform.OS === 'web') {
      if (!data.url) throw new Error('No se pudo abrir el proveedor');
      window.location.href = data.url;
      throw new Error('Redirigiendo…');
    }

    if (!data.url) throw new Error('No se pudo iniciar sesión social');

    const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
    if (result.type !== 'success' || !result.url) {
      throw new Error('Inicio de sesión cancelado');
    }

    const callback = await handleAuthCallbackUrl(result.url);
    if (callback.status === 'error') throw new Error(callback.message);
    if (callback.status !== 'signed_in') {
      throw new Error('No se completó el inicio de sesión');
    }

    const token = await supabaseGetAccessToken();
    if (!token) throw new Error('Sesión no disponible tras OAuth');

    return syncOAuthUser(token);
  } catch (e) {
    throw mapNetworkError(e);
  }
}

export function isOAuthProviderAvailable(provider: OAuthProvider): boolean {
  if (provider === 'apple' && Platform.OS === 'android') return false;
  return true;
}
