"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
} from "react"
import { isSoundEffectsMuted } from "@/games/lib/audio/sound-mute"

export const SOUND_SOURCES = {
  flip: "/sounds/flipcard.wav",
  spin: "/sounds/spin.wav",
  victory: "/sounds/victory.mp3",
  bombStart: "/sounds/bomb/bomb-start.wav",
  bombTick: "/sounds/bomb/bomb-tick.wav",
  bombTickFast: "/sounds/bomb/bomb-tick-fast.wav",
  bombExplosion: "/sounds/bomb/bomb-explosion.wav",
  uiClick: "/sounds/ui-click-soft.wav",
} as const

export type SoundName = keyof typeof SOUND_SOURCES

export const SOUND_NAMES = Object.keys(SOUND_SOURCES) as SoundName[]

export const SOUND_LABELS: Record<SoundName, string> = {
  flip: "قلب الكارت",
  spin: "لف العجلة",
  victory: "الفوز",
  bombStart: "بداية القنبلة",
  bombTick: "تكة القنبلة",
  bombTickFast: "تكة سريعة",
  bombExplosion: "انفجار القنبلة",
  uiClick: "نقر التفاعل",
}

export type SoundSettings = {
  enabled: boolean
  volume: number
  uiClickEnabled: boolean
}

export const DEFAULT_SOUND_SETTINGS: SoundSettings = {
  enabled: true,
  volume: 0.7,
  uiClickEnabled: true,
}

export const SOUND_VOLUME_LEVELS = [
  { value: 0.35, label: "هادئ" },
  { value: 0.7, label: "متوسط" },
  { value: 1, label: "عالي" },
] as const

const SOUND_SETTINGS_STORAGE_KEY = "qa3da-sound-settings"

function clampVolume(value: number) {
  if (!Number.isFinite(value)) return DEFAULT_SOUND_SETTINGS.volume
  return Math.min(1, Math.max(0, value))
}

function normalizeSoundSettings(value: Partial<SoundSettings>): SoundSettings {
  return {
    enabled: value.enabled ?? DEFAULT_SOUND_SETTINGS.enabled,
    volume: clampVolume(value.volume ?? DEFAULT_SOUND_SETTINGS.volume),
    uiClickEnabled:
      value.uiClickEnabled ?? DEFAULT_SOUND_SETTINGS.uiClickEnabled,
  }
}

export function readStoredSoundSettings(): SoundSettings {
  if (typeof window === "undefined") return DEFAULT_SOUND_SETTINGS

  try {
    const stored = window.localStorage.getItem(SOUND_SETTINGS_STORAGE_KEY)
    return stored
      ? normalizeSoundSettings(JSON.parse(stored))
      : DEFAULT_SOUND_SETTINGS
  } catch {
    return DEFAULT_SOUND_SETTINGS
  }
}

export function writeStoredSoundSettings(settings: SoundSettings) {
  if (typeof window === "undefined") return

  try {
    window.localStorage.setItem(
      SOUND_SETTINGS_STORAGE_KEY,
      JSON.stringify(settings)
    )
  } catch {
    // Ignore storage errors.
  }
}

class Qa3daSoundManager {
  #players = new Map<SoundName, HTMLAudioElement>()
  #settings: SoundSettings = { ...DEFAULT_SOUND_SETTINGS }

  configure(settings: SoundSettings) {
    this.#settings = normalizeSoundSettings(settings)
    for (const player of this.#players.values()) {
      player.volume = this.#settings.volume
    }
  }

  preload(names: SoundName[] = SOUND_NAMES) {
    names.forEach((name) => this.#getPlayer(name))
  }

  play(name: SoundName) {
    if (isSoundEffectsMuted()) return

    const { enabled, volume, uiClickEnabled } = this.#settings
    if (!enabled || volume <= 0) return
    if (name === "uiClick" && !uiClickEnabled) return

    const player = this.#getPlayer(name)
    player.volume = volume
    player.currentTime = 0
    // Browsers reject play() before the first user interaction.
    player.play().catch(() => {})
  }

  stop(name: SoundName) {
    const player = this.#players.get(name)
    if (!player) return
    player.pause()
    player.currentTime = 0
  }

  stopAll() {
    for (const player of this.#players.values()) player.pause()
  }

  dispose() {
    this.stopAll()
    this.#players.clear()
  }

  #getPlayer(name: SoundName) {
    let player = this.#players.get(name)
    if (!player) {
      player = new Audio(SOUND_SOURCES[name])
      player.preload = "auto"
      player.volume = this.#settings.volume
      this.#players.set(name, player)
    }
    return player
  }
}

export const qa3daSounds = new Qa3daSoundManager()

type SoundContextValue = {
  settings: SoundSettings
  mounted: boolean
  setEnabled: (enabled: boolean) => void
  setVolume: (volume: number) => void
  updateSettings: (patch: Partial<SoundSettings>) => void
  play: (name: SoundName) => void
  stop: (name: SoundName) => void
}

const SoundContext = createContext<SoundContextValue | null>(null)

export function SoundProvider({ children }: PropsWithChildren) {
  const [settings, setSettings] = useState<SoundSettings>(
    DEFAULT_SOUND_SETTINGS
  )
  const [mounted, setMounted] = useState(false)
  const settingsRef = useRef(settings)

  useEffect(() => {
    const stored = readStoredSoundSettings()
    settingsRef.current = stored
    qa3daSounds.configure(stored)
    qa3daSounds.preload()
    setSettings(stored)
    setMounted(true)

    return () => qa3daSounds.dispose()
  }, [])

  const updateSettings = useCallback((patch: Partial<SoundSettings>) => {
    const next = normalizeSoundSettings({ ...settingsRef.current, ...patch })
    settingsRef.current = next
    qa3daSounds.configure(next)
    if (!next.enabled) qa3daSounds.stopAll()
    writeStoredSoundSettings(next)
    setSettings(next)
  }, [])

  const setEnabled = useCallback(
    (enabled: boolean) => updateSettings({ enabled }),
    [updateSettings]
  )
  const setVolume = useCallback(
    (volume: number) => updateSettings({ volume }),
    [updateSettings]
  )
  const play = useCallback((name: SoundName) => qa3daSounds.play(name), [])
  const stop = useCallback((name: SoundName) => qa3daSounds.stop(name), [])

  const value = useMemo<SoundContextValue>(
    () => ({
      settings,
      mounted,
      setEnabled,
      setVolume,
      updateSettings,
      play,
      stop,
    }),
    [settings, mounted, setEnabled, setVolume, updateSettings, play, stop]
  )

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
}

export function useSound() {
  const context = useContext(SoundContext)
  if (!context) {
    throw new Error("useSound must be used inside a SoundProvider.")
  }
  return context
}
