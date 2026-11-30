import type { GameThemeKey } from '../data/games';

export interface GamePalette {
  card: string;
  border: string;
  shadow: string;
  title: string;
  titleHover: string;
  description: string;
  badgeBackground: string;
  badgeForeground: string;
  badgeBorder: string;
  iconBoxBackground: string;
  iconBoxBorder: string;
  iconForeground: string;
  iconWatermark: string;
  actionBackground: string;
  actionForeground: string;
  actionBorder: string;
  actionHoverBackground: string;
  disabledBackground: string;
  disabledForeground: string;
  disabledBorder: string;
}

// Exact values from features/games/lib/gameTheme.ts (Tailwind palette hex).
export const GAME_THEMES: Record<GameThemeKey, GamePalette> = {
  nordic: {
    card: '#020617', border: '#334155', shadow: '#334155',
    title: '#F1F5F9', titleHover: '#7DD3FC', description: '#94A3B8',
    badgeBackground: '#0C4A6E', badgeForeground: '#BAE6FD', badgeBorder: '#0284C780',
    iconBoxBackground: '#1E293B', iconBoxBorder: '#475569', iconForeground: '#38BDF8', iconWatermark: '#334155',
    actionBackground: '#0284C7', actionForeground: '#020617', actionBorder: '#7DD3FC', actionHoverBackground: '#0EA5E9',
    disabledBackground: '#18181B', disabledForeground: '#52525B', disabledBorder: '#27272A',
  },
  sunset: {
    card: '#7C2D12', border: '#9A3412', shadow: '#7C2D12',
    title: '#FFEDD5', titleHover: '#FBBF24', description: '#FDBA74B3',
    badgeBackground: '#9A3412', badgeForeground: '#FDE68A', badgeBorder: '#F59E0B66',
    iconBoxBackground: '#7C2D12CC', iconBoxBorder: '#C2410C', iconForeground: '#FBBF24', iconWatermark: '#7C2D12',
    actionBackground: '#EA580C', actionForeground: '#FFFFFF', actionBorder: '#FB923C', actionHoverBackground: '#F97316',
    disabledBackground: '#18181B', disabledForeground: '#52525B', disabledBorder: '#27272A',
  },
  dark: {
    card: '#09090B', border: '#27272A', shadow: '#18181B',
    title: '#F4F4F5', titleHover: '#FB7185', description: '#A1A1AA',
    badgeBackground: '#E11D48', badgeForeground: '#FFFFFF', badgeBorder: '#F43F5E66',
    iconBoxBackground: '#18181B', iconBoxBorder: '#3F3F46', iconForeground: '#F43F5E', iconWatermark: '#3F3F46',
    actionBackground: '#E11D48', actionForeground: '#FFFFFF', actionBorder: '#F43F5E', actionHoverBackground: '#F43F5E',
    disabledBackground: '#18181B', disabledForeground: '#52525B', disabledBorder: '#27272A',
  },
  emerald: {
    card: '#022C22', border: '#065F46', shadow: '#064E3B',
    title: '#D1FAE5', titleHover: '#34D399', description: '#6EE7B7B3',
    badgeBackground: '#065F46', badgeForeground: '#A7F3D0', badgeBorder: '#05966980',
    iconBoxBackground: '#064E3B99', iconBoxBorder: '#047857', iconForeground: '#34D399', iconWatermark: '#064E3B',
    actionBackground: '#047857', actionForeground: '#D1FAE5', actionBorder: '#10B981', actionHoverBackground: '#059669',
    disabledBackground: '#18181B', disabledForeground: '#52525B', disabledBorder: '#27272A',
  },
};
