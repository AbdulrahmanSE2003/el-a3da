export type ColorScheme = "light" | "dark"

export type AccentKey =
  | "cafe"
  | "original-green"
  | "night-blue"
  | "ember-red"
  | "velvet-purple"
  | "mango"
  | "espresso"

export interface AccentSeed {
  background: string
  foreground: string
  paper: string
  paperWarm: string
  primary: string
  primaryForeground: string
  secondary: string
  mutedForeground: string
  border: string
  ink: string
  inkSoft: string
  inkGlow: string
  steam: string
  radius: number
}

export const accents: Record<AccentKey, Record<ColorScheme, AccentSeed>> = {
  cafe: {
    light: {
      background: "#FAF6F0",
      foreground: "#1C1512",
      paper: "#FAF6F0",
      paperWarm: "#EFE8DF",
      primary: "#B5832A",
      primaryForeground: "#FFFFFF",
      secondary: "#E2D7CB",
      mutedForeground: "#786458",
      border: "#D1C2B4",
      ink: "#1C1512",
      inkSoft: "#42352E",
      inkGlow: "#AF5308",
      steam: "#BCAAA4",
      radius: 0,
    },
    dark: {
      background: "#14110F",
      foreground: "#F7EFEA",
      paper: "#14110F",
      paperWarm: "#1F1A17",
      primary: "#B5832A",
      primaryForeground: "#14110F",
      secondary: "#332B26",
      mutedForeground: "#BFAEA3",
      border: "#52443C",
      ink: "#F7EFEA",
      inkSoft: "#D4C3B7",
      inkGlow: "#AF5308",
      steam: "#857266",
      radius: 0,
    },
  },
  "original-green": {
    light: {
      background: "#F6FAF2",
      foreground: "#0F1A0A",
      paper: "#F6FAF2",
      paperWarm: "#EAF2E2",
      primary: "#4B9E00",
      primaryForeground: "#FFFFFF",
      secondary: "#D8E6CC",
      mutedForeground: "#5B734C",
      border: "#B8D4A3",
      ink: "#0F1A0A",
      inkSoft: "#2B3D20",
      inkGlow: "#4B9E00",
      steam: "#A2B895",
      radius: 8,
    },
    dark: {
      background: "#111A0D",
      foreground: "#F0F5E8",
      paper: "#111A0D",
      paperWarm: "#1B2A14",
      primary: "#A1FF00",
      primaryForeground: "#17210F",
      secondary: "#293C1D",
      mutedForeground: "#C0D0AE",
      border: "#405B2B",
      ink: "#F0F5E8",
      inkSoft: "#CAD8B8",
      inkGlow: "#C4FF67",
      steam: "#647B50",
      radius: 8,
    },
  },
  "night-blue": {
    light: {
      background: "#F4F6FB",
      foreground: "#0B101D",
      paper: "#F4F6FB",
      paperWarm: "#E6EAF5",
      primary: "#4F46E5",
      primaryForeground: "#FFFFFF",
      secondary: "#D2D9EE",
      mutedForeground: "#566183",
      border: "#B2BDDF",
      ink: "#0B101D",
      inkSoft: "#242E46",
      inkGlow: "#4F46E5",
      steam: "#98A2C0",
      radius: 10,
    },
    dark: {
      background: "#101624",
      foreground: "#F0EFF8",
      paper: "#101624",
      paperWarm: "#182034",
      primary: "#B9A6FF",
      primaryForeground: "#101624",
      secondary: "#232B44",
      mutedForeground: "#B7BCE6",
      border: "#45466B",
      ink: "#F0EFF8",
      inkSoft: "#C7CCF5",
      inkGlow: "#D9D0FF",
      steam: "#6F789C",
      radius: 10,
    },
  },
  "ember-red": {
    light: {
      background: "#FCF5F5",
      foreground: "#1F0A0B",
      paper: "#FCF5F5",
      paperWarm: "#F7E9E9",
      primary: "#E11D48",
      primaryForeground: "#FFFFFF",
      secondary: "#EED4D5",
      mutedForeground: "#835659",
      border: "#E0B4B6",
      ink: "#1F0A0B",
      inkSoft: "#442224",
      inkGlow: "#E11D48",
      steam: "#C4989B",
      radius: 10,
    },
    dark: {
      background: "#211213",
      foreground: "#FFF0EE",
      paper: "#211213",
      paperWarm: "#392020",
      primary: "#FF626B",
      primaryForeground: "#281315",
      secondary: "#492729",
      mutedForeground: "#E5BFC0",
      border: "#6D3A40",
      ink: "#FFF0EE",
      inkSoft: "#E8C6C5",
      inkGlow: "#FF858C",
      steam: "#906366",
      radius: 10,
    },
  },
  "velvet-purple": {
    light: {
      background: "#FAF5FF",
      foreground: "#140A1F",
      paper: "#FAF5FF",
      paperWarm: "#F2E7FE",
      primary: "#9333EA",
      primaryForeground: "#FFFFFF",
      secondary: "#E4D0FC",
      mutedForeground: "#6F5290",
      border: "#D1B1F7",
      ink: "#140A1F",
      inkSoft: "#342149",
      inkGlow: "#9333EA",
      steam: "#B297CD",
      radius: 10,
    },
    dark: {
      background: "#1C0D2E",
      foreground: "#F8F0FF",
      paper: "#1C0D2E",
      paperWarm: "#2B1545",
      primary: "#A855F7",
      primaryForeground: "#1C0D2E",
      secondary: "#3D1F63",
      mutedForeground: "#D1B3F2",
      border: "#6B21A8",
      ink: "#F8F0FF",
      inkSoft: "#D1B3F2",
      inkGlow: "#E4C7FF",
      steam: "#8B73A8",
      radius: 10,
    },
  },
  mango: {
    light: {
      background: "#FFFBEB",
      foreground: "#1F1406",
      paper: "#FFFBEB",
      paperWarm: "#FEF3C7",
      primary: "#F59E0B",
      primaryForeground: "#1F1406",
      secondary: "#FDE68A",
      mutedForeground: "#78521A",
      border: "#FBBF24",
      ink: "#1F1406",
      inkSoft: "#4A3212",
      inkGlow: "#EA580C",
      steam: "#FCD34D",
      radius: 8,
    },
    dark: {
      background: "#1E1406",
      foreground: "#FFFBEB",
      paper: "#1E1406",
      paperWarm: "#2E1E09",
      primary: "#F59E0B",
      primaryForeground: "#1E1406",
      secondary: "#422B0D",
      mutedForeground: "#FCD34D",
      border: "#78480E",
      ink: "#FFFBEB",
      inkSoft: "#FDE68A",
      inkGlow: "#FB923C",
      steam: "#9A6B25",
      radius: 8,
    },
  },
  espresso: {
    light: {
      background: "#FAFAFA",
      foreground: "#090909",
      paper: "#FAFAFA",
      paperWarm: "#F5F5F5",
      primary: "#262626",
      primaryForeground: "#FAFAFA",
      secondary: "#E5E5E5",
      mutedForeground: "#525252",
      border: "#D4D4D4",
      ink: "#090909",
      inkSoft: "#525252",
      inkGlow: "#262626",
      steam: "#D4D4D4",
      radius: 8,
    },
    dark: {
      background: "#121212",
      foreground: "#FAFAFA",
      paper: "#121212",
      paperWarm: "#1C1C1C",
      primary: "#E5E5E5",
      primaryForeground: "#121212",
      secondary: "#262626",
      mutedForeground: "#A3A3A3",
      border: "#333333",
      ink: "#FAFAFA",
      inkSoft: "#D4D4D4",
      inkGlow: "#F5F5F5",
      steam: "#525252",
      radius: 8,
    },
  },
}

export const semanticColors = {
  destructive: "#8B2E2E",
  destructiveForeground: "#FFFFFF",
  successLight: "#3F7D20",
  successDark: "#A1FF00",
  successForegroundLight: "#FFFFFF",
  successForegroundDark: "#14110F",
}

export const spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 12,
  four: 16,
  five: 20,
  six: 24,
  eight: 32,
  ten: 40,
  twelve: 48,
} as const
export const borderWidth = { hairline: 1, thin: 2, thick: 3 } as const
export const maxContentWidth = 450
export const tabBarHeight = 72

export const shadowOffsets = {
  card: { offset: 5, elevation: 5 },
  brutal: { offset: 3, elevation: 4 },
  brutalHover: { offset: 5, elevation: 6 },
  button: { offset: 4, elevation: 4 },
  buttonHover: { offset: 2, elevation: 2 },
  input: { offset: 4, elevation: 4 },
  badge: { offset: 2, elevation: 2 },
  badgeHover: { offset: 1, elevation: 1 },
  game: { offset: 4, elevation: 4 },
  gameHover: { offset: 7, elevation: 7 },
  dialog: { offset: 8, elevation: 8 },
  qa3da: { offset: 8, elevation: 8 },
  pressed: { offset: 0, elevation: 0 },
} as const

export const fontFamilies = {
  sans: "Cairo_400Regular",
  sansBold: "Cairo_700Bold",
  sansBlack: "Cairo_900Black",
  mono: "IBMPlexMono_400Regular",
  monoMedium: "IBMPlexMono_500Medium",
} as const

export const fontSizes = {
  xs: 10,
  sm: 12,
  base: 14,
  md: 16,
  lg: 18,
  xl: 20,
  "2xl": 24,
  "3xl": 30,
  "4xl": 36,
} as const
export const lineHeights = {
  tight: 1.2,
  snug: 1.35,
  normal: 1.6,
  relaxed: 1.75,
  loose: 1.9,
} as const
export const fontWeights = {
  regular: "400",
  medium: "500",
  bold: "700",
  black: "900",
} as const

export const labels = {
  cafe: "قهوة سكيتو",
  "original-green": "ماتشا",
  "night-blue": "موهيتو بلوبيري",
  "ember-red": "عنّاب ساقع",
  "velvet-purple": "سموزي برقوق",
  mango: "سموزي مانجو",
  espresso: "إسبريسو غامق",
} as const

export const descriptions = {
  cafe: "الهوية الكلاسيكية — بني نحاسي دافئ بريحة البُن الأصلي",
  "original-green": "إنتعاش أخضر عصري للقعدات والمزاج الرايق",
  "night-blue": "انتعاش أزرق بارد ولطيف مع أجواء سهرة ليلية رايقة",
  "ember-red": "أحمر عنابي دافئ بلمسة خشبية وقعدة رايقة",
  "velvet-purple": "بنفسجي مخملي عميق مع أسطح برقوقية هادئة",
  mango: "انتعاش مانجو ذهبي منعش ويدي حيوية للقعدة",
  espresso: "شوت اسبريسو يدي طاقة وسهرة للقعدة",
} as const
