export type Qa3daAccentTheme =
  | "cafe"
  | "original-green"
  | "night-blue"
  | "ember-red"
  | "velvet-purple"
  | "mango"
  | "espresso"

export const QA3DA_ACCENT_THEMES: Qa3daAccentTheme[] = [
  "cafe",
  "original-green",
  "night-blue",
  "ember-red",
  "velvet-purple",
  "mango",
  "espresso",
]

export const QA3DA_ACCENT_THEME_STORAGE_KEY = "qa3da-accent-theme"

export const QA3DA_DEFAULT_ACCENT_THEME: Qa3daAccentTheme = "cafe"

export const QA3DA_ACCENT_THEME_META: Record<
  Qa3daAccentTheme,
  {
    label: string
    description: string
    surface: string
    border: string
    accent: string
    accentBg: string
  }
> = {
  cafe: {
    label: "قهوة سكيتو",
    description: "الهوية الكلاسيكية — بني نحاسي دافئ بريحة البُن الأصلي",
    surface: "var(--paper-warm)",
    border: "color-mix(in srgb, var(--accent-theme) 40%, var(--ink))",
    accent: "var(--accent-theme)",
    accentBg: "color-mix(in srgb, var(--accent-theme) 12%, transparent)",
  },
  "original-green": {
    label: "ماتشا",
    description: "إنتعاش أخضر عصري للقعدات والمزاج الرايق",
    surface: "var(--paper-warm)",
    border: "color-mix(in srgb, var(--accent-theme) 40%, var(--ink))",
    accent: "var(--accent-theme)",
    accentBg: "color-mix(in srgb, var(--accent-theme) 12%, transparent)",
  },
  "night-blue": {
    label: "موهيتو بلوبيري",
    description: "انتعاش أزرق بارد ولطيف مع أجواء سهرة ليلية رايقة",
    surface: "var(--paper-warm)",
    border: "color-mix(in srgb, var(--accent-theme) 38%, var(--ink))",
    accent: "var(--accent-theme)",
    accentBg: "color-mix(in srgb, var(--accent-theme) 12%, transparent)",
  },
  "ember-red": {
    label: "عنّاب ساقع",
    description: "أحمر عنابي دافئ بلمسة خشبية وقعدة رايقة",
    surface: "var(--paper-warm)",
    border: "color-mix(in srgb, var(--accent-theme) 40%, var(--ink))",
    accent: "var(--accent-theme)",
    accentBg: "color-mix(in srgb, var(--accent-theme) 12%, transparent)",
  },
  "velvet-purple": {
    label: "سموزي برقوق",
    description: "بنفسجي مخملي عميق مع أسطح برقوقية هادئة",
    surface: "var(--paper-warm)",
    border: "color-mix(in srgb, var(--accent-theme) 40%, var(--ink))",
    accent: "var(--accent-theme)",
    accentBg: "color-mix(in srgb, var(--accent-theme) 12%, transparent)",
  },
  mango: {
    label: "سموزي مانجو",
    description: "انتعاش مانجو ذهبي منعش ويدي حيوية للقعدة",
    surface: "var(--paper-warm)",
    border: "color-mix(in srgb, var(--accent-theme) 40%, var(--ink))",
    accent: "var(--accent-theme)",
    accentBg: "color-mix(in srgb, var(--accent-theme) 12%, transparent)",
  },
  espresso: {
    label: "إسبريسو خام",
    description: "شوت اسبريسو يدي طاقة وسهرة للقعدة",
    surface: "var(--paper-warm)",
    border: "color-mix(in srgb, var(--accent-theme) 40%, var(--ink))",
    accent: "var(--accent-theme)",
    accentBg: "color-mix(in srgb, var(--accent-theme) 12%, transparent)",
  },
}

export function isQa3daAccentTheme(value: unknown): value is Qa3daAccentTheme {
  return (
    typeof value === "string" &&
    (QA3DA_ACCENT_THEMES as readonly string[]).includes(value)
  )
}

export function getStoredQa3daAccentTheme(): Qa3daAccentTheme {
  if (typeof window === "undefined") return QA3DA_DEFAULT_ACCENT_THEME

  try {
    const stored = window.localStorage.getItem(QA3DA_ACCENT_THEME_STORAGE_KEY)

    if (isQa3daAccentTheme(stored)) return stored
  } catch {
    // Ignore storage errors.
  }

  return QA3DA_DEFAULT_ACCENT_THEME
}

export function setStoredQa3daAccentTheme(theme: Qa3daAccentTheme) {
  if (typeof window === "undefined") return

  try {
    window.localStorage.setItem(QA3DA_ACCENT_THEME_STORAGE_KEY, theme)
  } catch {
    // Ignore storage errors.
  }
}

export interface ThemeStylePreview {
  surface: string
  foreground: string
  muted: string
  accent: string
  border: string
  shadow: string
}

/**
 * بيانات المعاينة الثابتة (swatches) لكل ثيم.
 * مصدر واحد للثيمات: QA3DA_ACCENT_THEMES و QA3DA_ACCENT_THEME_META.
 */
export const THEME_STYLES: Record<Qa3daAccentTheme, ThemeStylePreview> = {
  cafe: {
    surface: "#F5F0E8",
    foreground: "#0F0D0A",
    muted: "#2C2820",
    accent: "#B5832A",
    border: "#0F0D0A",
    shadow: "3px 3px 0 #0F0D0A",
  },
  "original-green": {
    surface: "#111A0D",
    foreground: "#F0F5E8",
    muted: "#C0D0AE",
    accent: "#A1FF00",
    border: "#405B2B",
    shadow: "0 3px 12px rgb(0 0 0 / 22%)",
  },
  "night-blue": {
    surface: "#101624",
    foreground: "#F0EFF8",
    muted: "#B7BCE6",
    accent: "#B9A6FF",
    border: "#45466B",
    shadow: "0 3px 12px rgb(0 0 0 / 20%)",
  },
  "ember-red": {
    surface: "#211213",
    foreground: "#FFF0EE",
    muted: "#E5BFC0",
    accent: "#FF626B",
    border: "#6D3A40",
    shadow: "0 3px 12px rgb(0 0 0 / 20%)",
  },
  "velvet-purple": {
    surface: "#1C0D2E",
    foreground: "#F8F0FF",
    muted: "#D1B3F2",
    accent: "#A855F7",
    border: "#6B21A8",
    shadow: "0 3px 12px rgb(0 0 0 / 20%)",
  },
  mango: {
    surface: "#FFFBEB",
    foreground: "#1F1406",
    muted: "#78521A",
    accent: "#F59E0B",
    border: "#FBBF24",
    shadow: "0 3px 12px rgb(31 20 6 / 12%)",
  },
  espresso: {
    surface: "#FAFAFA",
    foreground: "#090909",
    muted: "#525252",
    accent: "#262626",
    border: "#D4D4D4",
    shadow: "0 3px 12px rgb(9 9 9 / 12%)",
  },
}
