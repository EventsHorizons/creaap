import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Appearance } from 'react-native';
import {
  buildThemePalette,
  type ColorPalette,
  type SemanticTheme,
  type ThemeMode,
} from './tokens/color.semantic';
import { resolveThemeMode, useThemeStore, type ThemePreference } from './themeStore';

export interface ThemeContextValue {
  /** Strict semantic token mapping (Light/Dark/HC) */
  theme: SemanticTheme;
  /** Full palette including bg, text, border, interactive accessors */
  colors: ColorPalette;
  isDark: boolean;
  isHighContrast: boolean;
  themeMode: ThemeMode;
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

  const themeMode = resolveThemeMode(preference, systemScheme);
  const systemIsDark = systemScheme === 'dark';
  const { theme, colors, isDark, isHighContrast } = buildThemePalette(themeMode, systemIsDark);

  const value = useMemo(
    () => ({
      theme,
      colors,
      isDark,
      isHighContrast,
      themeMode,
      preference,
      setPreference,
    }),
    [theme, colors, isDark, isHighContrast, themeMode, preference, setPreference],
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
