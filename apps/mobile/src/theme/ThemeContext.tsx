import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { useColorScheme } from '@/hooks/use-color-scheme';

import { THEMES } from './themes';
import { readAppearance, readTheme, writeAppearance, writeTheme } from './storage';
import type {
  AppearancePreference,
  AppTheme,
  ColorScheme,
  ThemeContextValue,
  ThemeKey,
} from './types';

const DEFAULT_THEME: ThemeKey = 'cafe';
const DEFAULT_APPEARANCE: AppearancePreference = 'system';

const ThemeContext = createContext<ThemeContextValue | null>(null);

function resolveColorScheme(
  preference: AppearancePreference,
  systemScheme: ReturnType<typeof useColorScheme>,
): ColorScheme {
  if (preference !== 'system') return preference;
  return systemScheme === 'dark' ? 'dark' : 'light';
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeKey, setThemeKeyState] = useState<ThemeKey>(() => readTheme() ?? DEFAULT_THEME);
  const [appearancePreference, setAppearancePreferenceState] = useState<AppearancePreference>(
    () => readAppearance() ?? DEFAULT_APPEARANCE,
  );
  const systemColorScheme = useColorScheme();

  const colorScheme = resolveColorScheme(appearancePreference, systemColorScheme);

  const setTheme = useCallback((key: ThemeKey) => {
    setThemeKeyState(key);
    writeTheme(key);
  }, []);

  const setAppearancePreference = useCallback((preference: AppearancePreference) => {
    setAppearancePreferenceState(preference);
    writeAppearance(preference);
  }, []);

  const theme: AppTheme = THEMES[themeKey][colorScheme];

  const value = useMemo<ThemeContextValue>(
    () => ({
      themeKey,
      colorScheme,
      appearancePreference,
      theme,
      setTheme,
      setAppearancePreference,
    }),
    [themeKey, colorScheme, appearancePreference, theme, setTheme, setAppearancePreference],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useAppTheme must be used within a ThemeProvider');
  }
  return ctx;
}

export const THEME_DEFAULTS = {
  theme: DEFAULT_THEME,
  appearance: DEFAULT_APPEARANCE,
};
