import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import type { ColorSchemeName } from 'react-native';
import type { ThemeMode } from './tokens/color.semantic';

export type ThemePreference = ThemeMode | 'system';

const STORAGE_KEY = 'creaap_theme_preference';

interface ThemeState {
  preference: ThemePreference;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  setPreference: (preference: ThemePreference) => Promise<void>;
}

const VALID_PREFERENCES: ThemePreference[] = ['light', 'dark', 'system', 'highContrast'];

export function resolveThemeMode(
  preference: ThemePreference,
  systemScheme: ColorSchemeName | null | undefined,
): ThemeMode {
  if (preference === 'highContrast') return 'highContrast';
  if (preference === 'system') return systemScheme === 'dark' ? 'dark' : 'light';
  return preference;
}

/** @deprecated Use resolveThemeMode — kept for compat */
export function resolveIsDark(
  preference: ThemePreference,
  systemScheme: ColorSchemeName | null | undefined,
): boolean {
  const mode = resolveThemeMode(preference, systemScheme);
  if (mode === 'highContrast') return systemScheme === 'dark';
  return mode === 'dark';
}

export const useThemeStore = create<ThemeState>((set) => ({
  preference: 'system',
  hydrated: false,

  hydrate: async () => {
    try {
      const stored = await SecureStore.getItemAsync(STORAGE_KEY);
      if (stored && VALID_PREFERENCES.includes(stored as ThemePreference)) {
        set({ preference: stored as ThemePreference, hydrated: true });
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
