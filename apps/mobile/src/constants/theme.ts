// Compatibility exports for the legacy template helpers. The actual design
// system lives in `src/theme`; these aliases keep older imports on the same
// tokens instead of maintaining a second palette.

import { THEMES } from '@/theme/themes';

export { Spacing, MAX_CONTENT_WIDTH as MaxContentWidth, TAB_BAR_HEIGHT as BottomTabInset } from '@/theme/spacing';
export { FontFamily as Fonts, FontFamily } from '@/theme/typography';
export { THEMES } from '@/theme/themes';
export type { ThemeKey, ColorScheme, AppTheme } from '@/theme/types';

export const Colors = {
  light: THEMES.cafe.light,
  dark: THEMES.cafe.dark,
} as const;

export type ThemeColor =
  | 'background'
  | 'foreground'
  | 'text'
  | 'textSecondary'
  | 'surface'
  | 'border'
  | 'muted'
  | 'backgroundElement'
  | 'backgroundSelected'
  | 'primary';
