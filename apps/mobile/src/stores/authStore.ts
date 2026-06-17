import { create } from 'zustand';
import type { UserSummary, OnboardingData, UpdateProfilePayload, ProfileSummary } from '@creaap/types';
import { apiFetch, setTokens, clearTokens, getRefreshToken, getAccessToken, setSessionExpiredHandler } from '../services/api';

interface AuthState {
  user: UserSummary | null;
  onboardingCompleted: boolean;
  isLoading: boolean;
  isHydrated: boolean;
  setUser: (user: UserSummary | null, onboardingCompleted?: boolean) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    email: string;
    password: string;
    displayName: string;
    username: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
  completeOnboarding: (data: OnboardingData) => Promise<void>;
  updateProfile: (data: UpdateProfilePayload) => Promise<ProfileSummary>;
}

type AuthResponse = {
  accessToken: string;
  refreshToken: string;
  user: UserSummary & { onboardingCompleted?: boolean };
};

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
      const data = await apiFetch<AuthResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      await setTokens(data.accessToken, data.refreshToken);
      set({
        user: data.user,
        onboardingCompleted: data.user.onboardingCompleted ?? false,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  register: async (payload) => {
    set({ isLoading: true });
    try {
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
    try {
      const token = await getAccessToken();
      if (!token) return;
      const data = await apiFetch<UserSummary & { onboardingCompleted: boolean }>('/auth/me');
      set({
        user: data,
        onboardingCompleted: data.onboardingCompleted,
      });
    } catch {
      await clearTokens();
    } finally {
      set({ isHydrated: true });
    }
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
    clearTokens().finally(() => {
      useAuthStore.setState({ user: null, onboardingCompleted: false });
    });
  });
}
