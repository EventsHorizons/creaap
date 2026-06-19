import * as Linking from 'expo-linking';
import { getSupabase } from './client';

export type AuthCallbackResult =
  | { status: 'signed_in' }
  | { status: 'recovery' }
  | { status: 'error'; message: string }
  | { status: 'none' };

function extractParams(url: string): Record<string, string> {
  const out: Record<string, string> = {};

  try {
    const parsed = Linking.parse(url);
    if (parsed.queryParams) {
      for (const [key, value] of Object.entries(parsed.queryParams)) {
        if (typeof value === 'string') out[key] = value;
      }
    }
  } catch {
    // ignore
  }

  const hashIdx = url.indexOf('#');
  if (hashIdx >= 0) {
    const hash = url.slice(hashIdx + 1);
    for (const part of hash.split('&')) {
      const [key, ...rest] = part.split('=');
      if (key) out[decodeURIComponent(key)] = decodeURIComponent(rest.join('='));
    }
  }

  return out;
}

export async function handleAuthCallbackUrl(url: string): Promise<AuthCallbackResult> {
  if (!url || (!url.includes('code=') && !url.includes('access_token') && !url.includes('error='))) {
    return { status: 'none' };
  }

  const params = extractParams(url);
  const errorDesc = params.error_description || params.error;
  if (errorDesc) {
    const message =
      errorDesc.includes('otp_expired') || errorDesc.includes('expired')
        ? 'El enlace caducó. Solicita uno nuevo desde la app.'
        : decodeURIComponent(errorDesc.replace(/\+/g, ' '));
    return { status: 'error', message };
  }

  const supabase = getSupabase();
  const code = params.code;
  const accessToken = params.access_token;
  const refreshToken = params.refresh_token;
  const type = params.type;

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) {
      return { status: 'error', message: error.message };
    }
    if (type === 'recovery') return { status: 'recovery' };
    return { status: 'signed_in' };
  }

  if (accessToken && refreshToken) {
    const { error } = await supabase.auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken,
    });
    if (error) {
      return { status: 'error', message: error.message };
    }
    if (type === 'recovery') return { status: 'recovery' };
    return { status: 'signed_in' };
  }

  return { status: 'none' };
}

export function isAuthCallbackUrl(url: string): boolean {
  return (
    url.includes('auth/callback') ||
    url.includes('auth/reset-password') ||
    url.includes('access_token=') ||
    url.includes('code=') ||
    url.includes('type=recovery')
  );
}
