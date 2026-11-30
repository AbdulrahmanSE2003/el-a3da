import {
  APPEARANCE_STORAGE_KEY,
  LEGACY_COLOR_SCHEME_KEY,
  THEME_STORAGE_KEY,
  parseAppearance,
  parseTheme,
} from './storage-shared';
import type { AppearancePreference, ThemeKey } from './types';

/**
 * Web/default preference store. Native Metro resolves `storage.native.ts`,
 * which uses SecureStore instead of localStorage.
 */
function readRaw(key: string): string | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeRaw(key: string, value: string): void {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
  } catch {
    /* noop */
  }
}

function removeRaw(key: string): void {
  try {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(key);
  } catch {
    /* noop */
  }
}

export function readTheme(): ThemeKey | null {
  return parseTheme(readRaw(THEME_STORAGE_KEY));
}

export function writeTheme(value: ThemeKey): void {
  writeRaw(THEME_STORAGE_KEY, value);
}

export function readAppearance(): AppearancePreference | null {
  const stored = parseAppearance(readRaw(APPEARANCE_STORAGE_KEY));
  if (stored) return stored;

  // Migrate the old two-state mobile key without losing a manual choice.
  const legacy = parseAppearance(readRaw(LEGACY_COLOR_SCHEME_KEY));
  if (legacy) {
    writeAppearance(legacy);
    removeRaw(LEGACY_COLOR_SCHEME_KEY);
  }
  return legacy;
}

export function writeAppearance(value: AppearancePreference): void {
  writeRaw(APPEARANCE_STORAGE_KEY, value);
  removeRaw(LEGACY_COLOR_SCHEME_KEY);
}
