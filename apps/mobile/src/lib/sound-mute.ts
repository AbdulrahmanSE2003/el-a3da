const SFX_STORAGE_KEY = 'qa3da-sound-effects-muted';
const LEGACY_STORAGE_KEY = 'qa3da-sound-muted';

let sfxMuted = false;
const sfxListeners = new Set<(muted: boolean) => void>();

function load() {
  if (typeof localStorage === 'undefined') return;
  let legacyRaw: string | null = null;
  try {
    legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
  } catch {
    /* noop */
  }
  if (legacyRaw !== null) {
    sfxMuted = legacyRaw === 'true';
    try {
      localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      /* noop */
    }
  } else {
    try {
      const raw = localStorage.getItem(SFX_STORAGE_KEY);
      if (raw !== null) sfxMuted = raw === 'true';
    } catch {
      /* noop */
    }
  }
}

function saveSfx() {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(SFX_STORAGE_KEY, String(sfxMuted));
  } catch {
    /* noop */
  }
}

export function isSoundEffectsMuted(): boolean {
  return sfxMuted;
}

export function setSoundEffectsMuted(next: boolean): void {
  if (next === sfxMuted) return;
  sfxMuted = next;
  saveSfx();
  for (const listener of sfxListeners) {
    try {
      listener(sfxMuted);
    } catch {
      /* noop */
    }
  }
}

export function toggleSoundEffectsMuted(): void {
  setSoundEffectsMuted(!sfxMuted);
}

export function subscribeToSoundEffectsMute(listener: (muted: boolean) => void): () => void {
  sfxListeners.add(listener);
  return () => {
    sfxListeners.delete(listener);
  };
}

load();
