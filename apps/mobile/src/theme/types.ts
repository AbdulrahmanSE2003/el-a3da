export type ThemeKey =
  | 'cafe'
  | 'original-green'
  | 'night-blue'
  | 'ember-red'
  | 'velvet-purple';

export type ColorScheme = 'light' | 'dark';

/** The user's appearance choice, distinct from the resolved color scheme. */
export type AppearancePreference = 'system' | ColorScheme;

export const APPEARANCE_PREFERENCES: AppearancePreference[] = ['system', 'light', 'dark'];

export const THEME_KEYS: ThemeKey[] = [
  'cafe',
  'original-green',
  'night-blue',
  'ember-red',
  'velvet-purple',
];

export const THEME_LABELS: Record<ThemeKey, string> = {
  'cafe': 'قهوة سكيتو',
  'original-green': 'ماتشا',
  'night-blue': 'موهيتو بلوبيري',
  'ember-red': 'عنّاب ساقع',
  'velvet-purple': 'سموزي برقوق',
};

export const THEME_DESCRIPTIONS: Record<ThemeKey, string> = {
  'cafe': 'الهوية الكلاسيكية — بني نحاسي دافئ بريحة البُن الأصلي',
  'original-green': 'إنتعاش أخضر عصري للقعدات والمزاج الرايق',
  'night-blue': 'انتعاش أزرق بارد ولطيف مع أجواء سهرة ليلية رايقة',
  'ember-red': 'أحمر عنابي دافئ بلمسة خشبية وقعدة رايقة',
  'velvet-purple': 'بنفسجي مخملي عميق مع أسطح برقوقية هادئة',
};

export interface ShadowOffsetToken {
  offset: number;
  elevation: number;
}

export interface ThemeShadows {
  color: string;
  softColor: string;
  destructiveColor: string;
  accentColor: string;
  card: ShadowOffsetToken;
  brutal: ShadowOffsetToken;
  brutalHover: ShadowOffsetToken;
  button: ShadowOffsetToken;
  buttonHover: ShadowOffsetToken;
  input: ShadowOffsetToken;
  badge: ShadowOffsetToken;
  badgeHover: ShadowOffsetToken;
  game: ShadowOffsetToken;
  gameHover: ShadowOffsetToken;
  dialog: ShadowOffsetToken;
  qa3da: ShadowOffsetToken;
  pressed: ShadowOffsetToken;
}

export interface AppTheme {
  // Surfaces
  background: string;
  foreground: string;
  surface: string;
  elevatedSurface: string;
  card: string;
  cardForeground: string;
  popover: string;
  popoverForeground: string;
  overlay: string;
  mutedForeground: string;

  // Brand / semantic
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  accent: string;
  accentForeground: string;
  border: string;
  input: string;
  inputBackground: string;
  ring: string;
  icon: string;
  iconMuted: string;

  // State
  destructive: string;
  destructiveForeground: string;
  success: string;
  successForeground: string;
  muted: string;

  // Brand (web) tokens reused for nav + surfaces
  ink: string;
  inkSoft: string;
  inkGlow: string;
  paper: string;
  paperWarm: string;
  copper: string;
  steam: string;

  // Shape tokens derived from the web --radius scale.
  radius: number;
  radiusScale: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
    xxxl: number;
    xxxxl: number;
    full: number;
  };
  borderWidth: {
    hairline: number;
    thin: number;
    thick: number;
  };

  // Elevation / brutalist tokens derived from the web shadow utilities.
  shadows: ThemeShadows;

  colorScheme: ColorScheme;
}

export interface ThemeContextValue {
  themeKey: ThemeKey;
  /** Resolved scheme: the OS value in System mode, otherwise the manual choice. */
  colorScheme: ColorScheme;
  appearancePreference: AppearancePreference;
  theme: AppTheme;
  setTheme: (key: ThemeKey) => void;
  setAppearancePreference: (preference: AppearancePreference) => void;
}
