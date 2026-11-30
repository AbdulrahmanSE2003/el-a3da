import * as SecureStore from 'expo-secure-store';

import {
  APPEARANCE_STORAGE_KEY,
  LEGACY_COLOR_SCHEME_KEY,
  THEME_STORAGE_KEY,
  parseAppearance,
  parseTheme,
} from './storage-shared';
import type { AppearancePreference, ThemeKey } from './types';

/**
 * Native preference store. SecureStore is bundled with Expo Go and persists
 * across app restarts on iOS and Android. Reads are synchronous so the first
 * render already reflects the saved preference; writes are asynchronous so
 * they never block the UI thread.
 */
function readRaw(key: string): string | null {
  try {
    return SecureStore.getItem(key);
  } catch {
    return null;
  }
}

function writeRaw(key: string, value: string): void {
  void SecureStore.setItemAsync(key, value).catch(() => {
    /* noop */
  });
}

function removeRaw(key: string): void {
  void SecureStore.deleteItemAsync(key).catch(() => {
    /* noop */
  });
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

  // Migrate the old localStorage-era two-state key when it exists.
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
