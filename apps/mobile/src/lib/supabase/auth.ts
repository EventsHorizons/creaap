import type { UserSummary } from '@creaap/types';

import { API_URL } from '@core/config/api';

import { fetchWithTimeout, withTimeout } from '@/lib/fetchWithTimeout';

import { isJwtExpired } from '@/lib/jwtUtils';

import { isSupabaseEnabled } from './env';

import { getAuthCallbackUrl, getPasswordResetRedirectUrl } from './authRedirect';



export type SupabaseRegisterPayload = {

  email: string;

  password: string;

  displayName: string;

  username: string;

};



export type SupabaseRegisterResult =
  | {
      needsOtpVerification: false;
      user: UserSummary & { onboardingCompleted: boolean; emailVerified?: boolean };
    }
  | { needsOtpVerification: true; email: string; message: string };

export type OtpVerifyResult = {
  user: UserSummary & { onboardingCompleted: boolean; emailVerified?: boolean };
};



function getClientModule() {

  // eslint-disable-next-line @typescript-eslint/no-require-imports

  return require('./client') as typeof import('./client');

}

async function persistApiSession(accessToken: string, refreshToken: string): Promise<void> {
  const { getSupabase, unlockSupabaseHostAfterLogin } = getClientModule();
  unlockSupabaseHostAfterLogin();
  const { error } = await getSupabase().auth.setSession({
    access_token: accessToken,
    refresh_token: refreshToken,
  });
  if (error) throw new Error(error.message);
}



function mapNetworkError(error: unknown): Error {

  const msg = error instanceof Error ? error.message : String(error);

  if (

    msg.includes('timed out') ||

    msg.includes('Network request failed') ||

    msg.includes('Failed to fetch') ||

    msg.includes('NetworkError') ||

    msg.includes('abort')

  ) {

    return new Error(
      `Sin conexión al servidor. ¿pnpm dev:api activo y misma WiFi? (${API_URL})`,
    );

  }

  return error instanceof Error ? error : new Error(msg);

}

async function parseApiError(res: Response): Promise<string> {

  const err = (await res.json().catch(() => ({}))) as { message?: string | string[] };

  const message = Array.isArray(err.message) ? err.message.join(', ') : err.message ?? res.statusText;
  if (res.status === 503) {
    return message || 'Supabase no está disponible. Restaura el proyecto e inténtalo de nuevo.';
  }
  return message;

}



async function syncAppUser(

  accessToken: string,

  body?: { displayName?: string; username?: string },

): Promise<UserSummary & { onboardingCompleted: boolean }> {

  const res = await fetchWithTimeout(`${API_URL}/auth/supabase/sync`, {

    method: 'POST',

    headers: {

      'Content-Type': 'application/json',

      Authorization: `Bearer ${accessToken}`,

    },

    body: JSON.stringify(body ?? {}),

  });



  if (!res.ok) throw new Error(await parseApiError(res));

  return res.json();

}



async function registerViaApi(payload: SupabaseRegisterPayload): Promise<SupabaseRegisterResult> {

  try {

    const res = await fetchWithTimeout(`${API_URL}/auth/supabase/register`, {

      method: 'POST',

      headers: { 'Content-Type': 'application/json' },

      body: JSON.stringify({

        email: payload.email.trim().toLowerCase(),

        password: payload.password,

        displayName: payload.displayName.trim(),

        username: payload.username.trim().toLowerCase(),

        redirectTo: getAuthCallbackUrl(),

      }),

    });



    const data = (await res.json().catch(() => ({}))) as {
      needsOtpVerification?: boolean;
      pendingEmailConfirmation?: boolean;
      email?: string;
      message?: string;
      id?: string;
    };

    if (!res.ok) throw new Error(await parseApiError(res));

    if (data.needsOtpVerification || data.pendingEmailConfirmation) {
      return {
        needsOtpVerification: true,
        email: data.email ?? payload.email,
        message: data.message ?? 'Te enviamos un código de 6 dígitos a tu correo.',
      };
    }

    const user = data as UserSummary & { onboardingCompleted: boolean };
    return { needsOtpVerification: false, user };

  } catch (e) {

    throw mapNetworkError(e);

  }

}



export async function checkApiReachable(): Promise<boolean> {

  try {

    const res = await fetchWithTimeout(`${API_URL}/auth/supabase/status`, {}, 5_000);

    if (!res.ok) return false;

    const data = (await res.json()) as { enabled?: boolean };

    return data.enabled === true;

  } catch {

    return false;

  }

}



export async function supabaseSignUp(payload: SupabaseRegisterPayload): Promise<SupabaseRegisterResult> {
  const result = await registerViaApi(payload);
  if (result.needsOtpVerification) {
    return result;
  }

  const isDemo = payload.email.trim().toLowerCase().endsWith('@creaap.app');
  const verified = result.user.emailVerified === true;
  if (!isDemo && !verified) {
    return {
      needsOtpVerification: true,
      email: payload.email.trim().toLowerCase(),
      message: 'Te enviamos un código de 6 dígitos a tu correo.',
    };
  }

  const signedIn = await supabaseSignIn(payload.email, payload.password);
  return { needsOtpVerification: false, user: signedIn };
}

export async function sendOtpEmail(email: string) {
  try {
    const res = await fetchWithTimeout(`${API_URL}/auth/supabase/send-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.trim().toLowerCase() }),
    });
    if (!res.ok) throw new Error(await parseApiError(res));
    return res.json() as Promise<{ ok: boolean; message: string }>;
  } catch (e) {
    throw mapNetworkError(e);
  }
}

export async function verifyOtpEmail(email: string, code: string): Promise<OtpVerifyResult> {
  try {
    const res = await fetchWithTimeout(`${API_URL}/auth/supabase/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.trim().toLowerCase(), code }),
    });
    if (!res.ok) throw new Error(await parseApiError(res));

    const data = (await res.json()) as {
      user: UserSummary & { onboardingCompleted: boolean; emailVerified?: boolean };
      accessToken: string;
      refreshToken: string;
    };

    await persistApiSession(data.accessToken, data.refreshToken);

    return { user: data.user };
  } catch (e) {
    throw mapNetworkError(e);
  }
}



/** Login via API — confirms email server-side, stores Supabase session on device. */

export async function supabaseSignIn(email: string, password: string) {

  const normalized = email.trim().toLowerCase();



  try {

    const res = await fetchWithTimeout(`${API_URL}/auth/supabase/login`, {

      method: 'POST',

      headers: { 'Content-Type': 'application/json' },

      body: JSON.stringify({ email: normalized, password }),

    });



    if (!res.ok) {

      throw new Error(await parseApiError(res));

    }



    const data = (await res.json()) as {

      user: UserSummary & { onboardingCompleted: boolean };

      accessToken: string;

      refreshToken: string;

    };



    await persistApiSession(data.accessToken, data.refreshToken);



    return data.user;

  } catch (e) {

    throw mapNetworkError(e);

  }

}



export async function resendConfirmationEmail(email: string) {

  try {

    const res = await fetchWithTimeout(`${API_URL}/auth/supabase/resend-confirmation`, {

      method: 'POST',

      headers: { 'Content-Type': 'application/json' },

      body: JSON.stringify({

        email: email.trim().toLowerCase(),

        redirectTo: getAuthCallbackUrl(),

      }),

    });



    if (!res.ok) throw new Error(await parseApiError(res));

    return res.json() as Promise<{ ok: boolean; message: string }>;

  } catch (e) {

    throw mapNetworkError(e);

  }

}



export async function supabaseSignOut() {
  if (!isSupabaseEnabled()) return;

  const { getSupabase } = getClientModule();
  // Local scope only — remote revoke hangs when Auth is unreachable (521 / timeouts).
  try {
    await withTimeout(
      getSupabase().auth.signOut({ scope: 'local' }),
      2_500,
      'supabase signOut',
    );
  } catch {
    // fall through to hard storage wipe
  }

  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { clearLocalSupabaseAuthStorage } = require('./sessionBootstrap') as typeof import('./sessionBootstrap');
  await clearLocalSupabaseAuthStorage().catch(() => undefined);

  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { resetSupabaseClient } = require('@creaap/supabase') as typeof import('@creaap/supabase');
    resetSupabaseClient();
  } catch {
    // ignore
  }
}



export async function clearOrphanedSupabaseSession() {

  if (!isSupabaseEnabled()) return;



  const { getSupabase } = getClientModule();

  const { data } = await getSupabase().auth.getSession();

  if (data.session) {

    await supabaseSignOut();

  }

}



export async function supabaseGetSessionUser(): Promise<

  (UserSummary & { onboardingCompleted: boolean }) | null

> {

  if (!isSupabaseEnabled()) return null;



  const { getSupabase } = getClientModule();

  let token: string | undefined;

  try {

    const { data } = await withTimeout(getSupabase().auth.getSession(), 5_000, 'supabase getSession');

    token = data.session?.access_token;

  } catch {

    return null;

  }

  if (!token) return null;



  if (isJwtExpired(token)) {

    await supabaseSignOut().catch(() => undefined);

    return null;

  }



  try {

    return await syncAppUser(token);

  } catch {

    return null;

  }

}



export async function supabaseResetPassword(email: string) {

  try {

    const res = await fetchWithTimeout(`${API_URL}/auth/supabase/forgot-password`, {

      method: 'POST',

      headers: { 'Content-Type': 'application/json' },

      body: JSON.stringify({

        email: email.trim().toLowerCase(),

        redirectTo: getPasswordResetRedirectUrl(),

      }),

    });



    if (!res.ok) throw new Error(await parseApiError(res));

    return res.json() as Promise<{ ok: boolean; message: string; devResetUrl?: string }>;

  } catch (e) {

    throw mapNetworkError(e);

  }

}



export function onSupabaseAuthStateChange(

  callback: (event: string, hasSession: boolean) => void,

): () => void {

  if (!isSupabaseEnabled()) return () => undefined;



  const { getSupabase } = getClientModule();

  const { data } = getSupabase().auth.onAuthStateChange((event, session) => {

    callback(event, Boolean(session));

  });



  return () => {

    data.subscription.unsubscribe();

  };

}


