import { create } from 'zustand';
import type { UserSummary, OnboardingData, UpdateProfilePayload, ProfileSummary } from '@creaap/types';
import { apiFetch, setTokens, clearTokens, getRefreshToken, getAccessToken, setSessionExpiredHandler } from '../../../../core/api/api';
import { isJwtExpired, isSupabaseIssuedToken } from '../../../../lib/jwtUtils';
import { withTimeout } from '../../../../lib/fetchWithTimeout';
import { isSupabaseAuthActive, isSupabaseClientConfigured, preferSupabaseAuth } from '../../../../lib/supabase/authMode';
import {
  clearOrphanedSupabaseSession,
  supabaseGetSessionUser,
  supabaseResetPassword,
  supabaseSignIn,
  supabaseSignOut,
  supabaseSignUp,
  type SupabaseRegisterResult,
} from '../../../../lib/supabase/auth';
import {
  signInWithOAuthProvider,
  type OAuthProvider,
} from '../../../../lib/supabase/socialAuth';

interface AuthState {
  user: UserSummary | null;
  onboardingCompleted: boolean;
  isLoading: boolean;
  isHydrated: boolean;
  setUser: (user: UserSummary | null, onboardingCompleted?: boolean) => void;
  login: (email: string, password: string) => Promise<void>;
  loginWithOAuth: (provider: OAuthProvider) => Promise<void>;
  register: (data: {
    email: string;
    password: string;
    displayName: string;
    username: string;
  }) => Promise<SupabaseRegisterResult | void>;
  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
  completeOnboarding: (data: OnboardingData) => Promise<void>;
  updateProfile: (data: UpdateProfilePayload) => Promise<ProfileSummary>;
  forgotPassword: (email: string) => Promise<{ devResetToken?: string }>;
}

type AuthResponse = {
  accessToken: string;
  refreshToken: string;
  user: UserSummary & { onboardingCompleted?: boolean };
};

let hydratePromise: Promise<void> | null = null;

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  onboardingCompleted: false,
  isLoading: false,
  isHydrated: false,

  setUser: (user, onboardingCompleted) =>
    set({ user, onboardingCompleted: onboardingCompleted ?? get().onboardingCompleted }),

  login: async (email, password) => {
    set({ isLoading: true });
    try {
      if (preferSupabaseAuth()) {
        const user = await supabaseSignIn(email, password);
        await clearTokens();
        set({
          user,
          onboardingCompleted: user.onboardingCompleted ?? false,
        });
        return;
      }

      const data = await apiFetch<AuthResponse>(
        '/auth/login',
        {
          method: 'POST',
          body: JSON.stringify({ email, password }),
        },
        false,
      );
      await setTokens(data.accessToken, data.refreshToken);
      set({
        user: data.user,
        onboardingCompleted: data.user.onboardingCompleted ?? false,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  loginWithOAuth: async (provider) => {
    set({ isLoading: true });
    try {
      const user = await signInWithOAuthProvider(provider);
      await clearTokens();
      set({
        user,
        onboardingCompleted: user.onboardingCompleted ?? true,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  register: async (payload) => {
    set({ isLoading: true });
    try {
      if (preferSupabaseAuth()) {
        const result = await supabaseSignUp(payload);
        if (result.needsOtpVerification) {
          return result;
        }
        set({
          user: result.user,
          onboardingCompleted: result.user.onboardingCompleted ?? false,
        });
        return result;
      }

      const data = await apiFetch<AuthResponse>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      await setTokens(data.accessToken, data.refreshToken);
      set({ user: data.user, onboardingCompleted: false });
    } finally {
      set({ isLoading: false });
    }
  },

  logout: async () => {
    // Clear app session first so UI leaves auth screens even if network hangs.
    set({ user: null, onboardingCompleted: false, isHydrated: true });

    await supabaseSignOut().catch(() => undefined);
    const refreshToken = await getRefreshToken();
    if (refreshToken) {
      await apiFetch(
        '/auth/logout',
        {
          method: 'POST',
          body: JSON.stringify({ refreshToken }),
        },
        false,
      ).catch(() => undefined);
    }
    await clearTokens();
    set({ user: null, onboardingCompleted: false, isHydrated: true });
  },

  hydrate: async () => {
    if (hydratePromise) return hydratePromise;

    hydratePromise = (async () => {
    try {
      await withTimeout(runHydrate(set), 6_000, 'auth hydrate');
    } catch {
      await clearTokens();
      if (await isSupabaseAuthActive().catch(() => false)) {
        await supabaseSignOut().catch(() => undefined);
      }
    } finally {
      set({ isHydrated: true });
    }
    })().finally(() => {
      hydratePromise = null;
    });

    return hydratePromise;
  },

  forgotPassword: async (email) => {
    if (await isSupabaseAuthActive()) {
      await supabaseResetPassword(email);
      return {};
    }
    const data = await apiFetch<{ message: string; devResetToken?: string }>(
      '/auth/forgot-password',
      {
        method: 'POST',
        body: JSON.stringify({ email: email.trim() }),
      },
      false,
    );
    return { devResetToken: data.devResetToken };
  },
  completeOnboarding: async (data) => {
    await apiFetch('/profiles/me/onboarding', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    set({ onboardingCompleted: true });
    await get().hydrate();
  },

  updateProfile: async (data) => {
    const updated = await apiFetch<ProfileSummary>('/profiles/me', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    set((state) => ({
      user: state.user ? { ...state.user, profile: updated } : null,
    }));
    return updated;
  },
}));

export function initAuthSessionHandler() {
  setSessionExpiredHandler(() => {
    void clearTokens().finally(async () => {
      if (await isSupabaseAuthActive()) {
        supabaseSignOut().catch(() => undefined);
      }
      useAuthStore.setState({ user: null, onboardingCompleted: false });
    });
  });
}

async function runHydrate(set: (partial: Partial<AuthState>) => void): Promise<void> {
  if (preferSupabaseAuth()) {
    const user = await supabaseGetSessionUser();
    await clearTokens();
    if (user) {
      set({
        user,
        onboardingCompleted: user.onboardingCompleted,
      });
    }
    return;
  }

  if (isSupabaseClientConfigured() && !(await isSupabaseAuthActive())) {
    await clearOrphanedSupabaseSession().catch(() => undefined);
  }

  const token = await getAccessToken();
  if (!token) return;

  if (isJwtExpired(token) || isSupabaseIssuedToken(token)) {
    await clearTokens();
    return;
  }

  const data = await apiFetch<UserSummary & { onboardingCompleted: boolean }>(
    '/auth/me',
    {},
    false,
  );
  set({
    user: data,
    onboardingCompleted: data.onboardingCompleted,
  });
}