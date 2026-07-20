import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { API_URL } from '../config/api';
import type { ApiError } from '@creaap/types';
import { isSupabaseAuthActive, isSupabaseClientConfigured } from '../../lib/supabase/authMode';
import { getSupabaseAccessToken, refreshSupabaseSession } from './supabaseSession';

const TOKEN_KEY = 'creaap_access_token';
const REFRESH_KEY = 'creaap_refresh_token';

async function getStored(key: string): Promise<string | null> {
  if (Platform.OS === 'web') {
    return localStorage.getItem(key);
  }
  return SecureStore.getItemAsync(key);
}

async function setStored(key: string, value: string): Promise<void> {
  if (Platform.OS === 'web') {
    localStorage.setItem(key, value);
    return;
  }
  await SecureStore.setItemAsync(key, value);
}

async function deleteStored(key: string): Promise<void> {
  if (Platform.OS === 'web') {
    localStorage.removeItem(key);
    return;
  }
  await SecureStore.deleteItemAsync(key);
}

export async function getAccessToken() {
  if (isSupabaseClientConfigured() || (await isSupabaseAuthActive())) {
    const supabaseToken = await getSupabaseAccessToken();
    if (supabaseToken) return supabaseToken;
    return getStored(TOKEN_KEY);
  }
  return getStored(TOKEN_KEY);
}

export async function getRefreshToken() {
  return getStored(REFRESH_KEY);
}

export async function setTokens(accessToken: string, refreshToken: string) {
  await setStored(TOKEN_KEY, accessToken);
  await setStored(REFRESH_KEY, refreshToken);
}

export async function clearTokens() {
  await deleteStored(TOKEN_KEY);
  await deleteStored(REFRESH_KEY);
}

let sessionExpiredHandler: (() => void) | null = null;

export function setSessionExpiredHandler(handler: () => void) {
  sessionExpiredHandler = handler;
}
export class ApiClientError extends Error {
  constructor(
    public statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = 'ApiClientError';
  }
}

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

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
  retry = true,
): Promise<T> {
  const token = await getAccessToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });

  if (res.status === 401 && retry) {
    if (await isSupabaseAuthActive()) {
      const refreshed = await refreshSupabaseSession();
      if (refreshed) {
        return apiFetch<T>(path, options, false);
      }
      const legacyToken = await refreshAccessToken();
      if (legacyToken) {
        return apiFetch<T>(path, options, false);
      }
      sessionExpiredHandler?.();
    } else {
      const newToken = await refreshAccessToken();
      if (newToken) {
        return apiFetch<T>(path, options, false);
      }
      sessionExpiredHandler?.();
    }
  }

  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as ApiError;
    const message = Array.isArray(err.message) ? err.message.join(', ') : err.message ?? res.statusText;
    throw new ApiClientError(res.status, message);
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}
