const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api/v1';

const COOKIE_NAME = 'creaap_admin_token';
const COOKIE_MAX_AGE = 7 * 24 * 60 * 60;

function setSessionCookie(token: string) {
  if (typeof document === 'undefined') return;
  const secure = typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; Max-Age=${COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
}

function clearSessionCookie() {
  if (typeof document === 'undefined') return;
  document.cookie = `${COOKIE_NAME}=; Path=/; Max-Age=0; SameSite=Lax`;
}

export async function api<T>(
  path: string,
  options: RequestInit = {},
  token?: string | null,
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API}${path}`, { ...options, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message ?? res.statusText);
  }
  return res.json();
}

export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(COOKIE_NAME);
}

export function setToken(token: string) {
  localStorage.setItem(COOKIE_NAME, token);
  setSessionCookie(token);
}

export function clearToken() {
  localStorage.removeItem(COOKIE_NAME);
  clearSessionCookie();
}
