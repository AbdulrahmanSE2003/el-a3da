import type { AppTheme, ColorScheme, ThemeKey, ThemeShadows } from './types';

// Web source of truth: app/globals.css (theme selectors + @theme radius scale).
// Values are copied exactly from the five `[data-accent-theme]` light/dark blocks.

const DESTRUCTIVE = '#8B2E2E';
const DESTRUCTIVE_FOREGROUND = '#FFFFFF';
const SUCCESS_LIGHT = '#3F7D20';
const SUCCESS_DARK = '#A1FF00';
const SUCCESS_FOREGROUND_LIGHT = '#FFFFFF';
const SUCCESS_FOREGROUND_DARK = '#14110F';

type ThemeSeed = {
  background: string;
  foreground: string;
  paper: string;
  paperWarm: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  mutedForeground: string;
  border: string;
  ink: string;
  inkSoft: string;
  inkGlow: string;
  steam: string;
  radius: number;
  colorScheme: ColorScheme;
};

function createShadows(seed: ThemeSeed): ThemeShadows {
  return {
    color: seed.ink,
    softColor: `${seed.ink}33`,
    destructiveColor: DESTRUCTIVE,
    accentColor: seed.primary,
    card: { offset: 3, elevation: 5 },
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
  };
}

function createTheme(seed: ThemeSeed): AppTheme {
  const { colorScheme } = seed;
  const isDark = colorScheme === 'dark';
  const round = (value: number) => Math.round(value);

  return {
    background: seed.background,
    foreground: seed.foreground,
    surface: seed.paperWarm,
    elevatedSurface: seed.paperWarm,
    card: seed.paperWarm,
    cardForeground: seed.foreground,
    popover: seed.paper,
    popoverForeground: seed.foreground,
    overlay: '#000000CC',
    mutedForeground: seed.mutedForeground,

    primary: seed.primary,
    primaryForeground: seed.primaryForeground,
    secondary: seed.secondary,
    secondaryForeground: seed.foreground,
    accent: seed.secondary,
    accentForeground: seed.foreground,
    border: seed.border,
    input: seed.border,
    inputBackground: seed.paper,
    ring: seed.primary,
    icon: seed.ink,
    iconMuted: seed.inkSoft,

    destructive: DESTRUCTIVE,
    destructiveForeground: DESTRUCTIVE_FOREGROUND,
    success: isDark ? SUCCESS_DARK : SUCCESS_LIGHT,
    successForeground: isDark ? SUCCESS_FOREGROUND_DARK : SUCCESS_FOREGROUND_LIGHT,
    muted: seed.secondary,

    ink: seed.ink,
    inkSoft: seed.inkSoft,
    inkGlow: seed.inkGlow,
    paper: seed.paper,
    paperWarm: seed.paperWarm,
    copper: seed.primary,
    steam: seed.steam,

    radius: seed.radius,
    radiusScale: {
      sm: round(seed.radius * 0.6),
      md: round(seed.radius * 0.8),
      lg: seed.radius,
      xl: round(seed.radius * 1.4),
      xxl: round(seed.radius * 1.8),
      xxxl: round(seed.radius * 2.2),
      xxxxl: round(seed.radius * 2.6),
      full: 999,
    },
    borderWidth: { hairline: 1, thin: 2, thick: 3 },
    shadows: createShadows(seed),
    colorScheme,
  };
}

const SEEDS: Record<ThemeKey, Record<ColorScheme, ThemeSeed>> = {
  cafe: {
    light: {
      background: '#FAF6F0', foreground: '#1C1512', paper: '#FAF6F0', paperWarm: '#EFE8DF',
      primary: '#B5832A', primaryForeground: '#FFFFFF', secondary: '#E2D7CB', mutedForeground: '#786458',
      border: '#D1C2B4', ink: '#1C1512', inkSoft: '#42352E', inkGlow: '#AF5308', steam: '#BCAAA4',
      radius: 0, colorScheme: 'light',
    },
    dark: {
      background: '#14110F', foreground: '#F7EFEA', paper: '#14110F', paperWarm: '#1F1A17',
      primary: '#B5832A', primaryForeground: '#14110F', secondary: '#332B26', mutedForeground: '#BFAEA3',
      border: '#52443C', ink: '#F7EFEA', inkSoft: '#D4C3B7', inkGlow: '#AF5308', steam: '#857266',
      radius: 0, colorScheme: 'dark',
    },
  },
  'original-green': {
    light: {
      background: '#F6FAF2', foreground: '#0F1A0A', paper: '#F6FAF2', paperWarm: '#EAF2E2',
      primary: '#4B9E00', primaryForeground: '#FFFFFF', secondary: '#D8E6CC', mutedForeground: '#5B734C',
      border: '#B8D4A3', ink: '#0F1A0A', inkSoft: '#2B3D20', inkGlow: '#4B9E00', steam: '#A2B895',
      radius: 8, colorScheme: 'light',
    },
    dark: {
      background: '#111A0D', foreground: '#F0F5E8', paper: '#111A0D', paperWarm: '#1B2A14',
      primary: '#A1FF00', primaryForeground: '#17210F', secondary: '#293C1D', mutedForeground: '#C0D0AE',
      border: '#405B2B', ink: '#F0F5E8', inkSoft: '#CAD8B8', inkGlow: '#C4FF67', steam: '#647B50',
      radius: 8, colorScheme: 'dark',
    },
  },
  'night-blue': {
    light: {
      background: '#F4F6FB', foreground: '#0B101D', paper: '#F4F6FB', paperWarm: '#E6EAF5',
      primary: '#4F46E5', primaryForeground: '#FFFFFF', secondary: '#D2D9EE', mutedForeground: '#566183',
      border: '#B2BDDF', ink: '#0B101D', inkSoft: '#242E46', inkGlow: '#4F46E5', steam: '#98A2C0',
      radius: 10, colorScheme: 'light',
    },
    dark: {
      background: '#101624', foreground: '#F0EFF8', paper: '#101624', paperWarm: '#182034',
      primary: '#B9A6FF', primaryForeground: '#101624', secondary: '#232B44', mutedForeground: '#B7BCE6',
      border: '#45466B', ink: '#F0EFF8', inkSoft: '#C7CCF5', inkGlow: '#D9D0FF', steam: '#6F789C',
      radius: 10, colorScheme: 'dark',
    },
  },
  'ember-red': {
    light: {
      background: '#FCF5F5', foreground: '#1F0A0B', paper: '#FCF5F5', paperWarm: '#F7E9E9',
      primary: '#E11D48', primaryForeground: '#FFFFFF', secondary: '#EED4D5', mutedForeground: '#835659',
      border: '#E0B4B6', ink: '#1F0A0B', inkSoft: '#442224', inkGlow: '#E11D48', steam: '#C4989B',
      radius: 10, colorScheme: 'light',
    },
    dark: {
      background: '#211213', foreground: '#FFF0EE', paper: '#211213', paperWarm: '#392020',
      primary: '#FF626B', primaryForeground: '#281315', secondary: '#492729', mutedForeground: '#E5BFC0',
      border: '#6D3A40', ink: '#FFF0EE', inkSoft: '#E8C6C5', inkGlow: '#FF858C', steam: '#906366',
      radius: 10, colorScheme: 'dark',
    },
  },
  'velvet-purple': {
    light: {
      background: '#FAF5FF', foreground: '#140A1F', paper: '#FAF5FF', paperWarm: '#F2E7FE',
      primary: '#9333EA', primaryForeground: '#FFFFFF', secondary: '#E4D0FC', mutedForeground: '#6F5290',
      border: '#D1B1F7', ink: '#140A1F', inkSoft: '#342149', inkGlow: '#9333EA', steam: '#B297CD',
      radius: 10, colorScheme: 'light',
    },
    dark: {
      background: '#1C0D2E', foreground: '#F8F0FF', paper: '#1C0D2E', paperWarm: '#2B1545',
      primary: '#A855F7', primaryForeground: '#1C0D2E', secondary: '#3D1F63', mutedForeground: '#D1B3F2',
      border: '#6B21A8', ink: '#F8F0FF', inkSoft: '#D1B3F2', inkGlow: '#E4C7FF', steam: '#8B73A8',
      radius: 10, colorScheme: 'dark',
    },
  },
};

export const THEMES: Record<ThemeKey, Record<ColorScheme, AppTheme>> = {
  cafe: { light: createTheme(SEEDS.cafe.light), dark: createTheme(SEEDS.cafe.dark) },
  'original-green': {
    light: createTheme(SEEDS['original-green'].light),
    dark: createTheme(SEEDS['original-green'].dark),
  },
  'night-blue': {
    light: createTheme(SEEDS['night-blue'].light),
    dark: createTheme(SEEDS['night-blue'].dark),
  },
  'ember-red': {
    light: createTheme(SEEDS['ember-red'].light),
    dark: createTheme(SEEDS['ember-red'].dark),
  },
  'velvet-purple': {
    light: createTheme(SEEDS['velvet-purple'].light),
    dark: createTheme(SEEDS['velvet-purple'].dark),
  },
};
