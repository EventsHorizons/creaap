import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import type { ColorSchemeName } from 'react-native';

export type ThemePreference = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'creaap_theme_preference';

interface ThemeState {
  preference: ThemePreference;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  setPreference: (preference: ThemePreference) => Promise<void>;
}

export function resolveIsDark(
  preference: ThemePreference,
  systemScheme: ColorSchemeName | null | undefined,
): boolean {
  if (preference === 'system') return systemScheme === 'dark';
  return preference === 'dark';
}

export const useThemeStore = create<ThemeState>((set) => ({
  preference: 'system',
  hydrated: false,

  hydrate: async () => {
    try {
      const stored = await SecureStore.getItemAsync(STORAGE_KEY);
      if (stored === 'light' || stored === 'dark' || stored === 'system') {
        set({ preference: stored, hydrated: true });
        return;
      }
    } catch {
      // ignore
    }
    set({ hydrated: true });
  },

  setPreference: async (preference) => {
    await SecureStore.setItemAsync(STORAGE_KEY, preference).catch(() => undefined);
    set({ preference });
  },
}));
