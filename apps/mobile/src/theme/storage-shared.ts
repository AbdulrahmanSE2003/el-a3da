import type { AppearancePreference, ThemeKey } from './types';
import { THEME_KEYS } from './types';

export const THEME_STORAGE_KEY = 'qa3da-theme';
export const APPEARANCE_STORAGE_KEY = 'qa3da-appearance';
export const LEGACY_COLOR_SCHEME_KEY = 'qa3da-color-scheme';

export function parseTheme(value: string | null): ThemeKey | null {
  if (!value) return null;
  return (THEME_KEYS as string[]).includes(value) ? (value as ThemeKey) : null;
}

export function parseAppearance(value: string | null): AppearancePreference | null {
  if (value === 'system' || value === 'light' || value === 'dark') return value;
  return null;
}
