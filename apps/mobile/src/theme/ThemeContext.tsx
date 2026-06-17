import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Appearance } from 'react-native';
import {
  darkColors,
  lightColors,
  createDarkTheme,
  createLightTheme,
  type ColorPalette,
  type SemanticTheme,
} from './palettes';
import { resolveIsDark, useThemeStore, type ThemePreference } from '@/stores/themeStore';

export interface ThemeContextValue {
  /** Strict semantic token mapping (Light/Dark inverse) */
  theme: SemanticTheme;
  /** Full palette including legacy `bg`, `text`, `border` accessors */
  colors: ColorPalette;
  isDark: boolean;
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => Promise<void>;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const preference = useThemeStore((s) => s.preference);
  const hydrate = useThemeStore((s) => s.hydrate);
  const setPreference = useThemeStore((s) => s.setPreference);
  const [systemScheme, setSystemScheme] = useState(Appearance.getColorScheme());

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    const sub = Appearance.addChangeListener(({ colorScheme }) => {
      setSystemScheme(colorScheme);
    });
    return () => sub.remove();
  }, []);

  const isDark = resolveIsDark(preference, systemScheme);
  const theme = isDark ? createDarkTheme() : createLightTheme();
  const colors = isDark ? darkColors : lightColors;

  const value = useMemo(
    () => ({ theme, colors, isDark, preference, setPreference }),
    [theme, colors, isDark, preference, setPreference],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
