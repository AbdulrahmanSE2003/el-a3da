import type { PlatformSymbol } from '@/theme/symbols';

import type { ActualBombCategory, BombCategoryKey } from './types';

export const minSeconds = 45;
export const maxSeconds = 85;
export const countDownTimer = 5;

type BombCategoryDisplay = {
  name: string;
  symbol: PlatformSymbol;
};

const actualBombCategories = {
  SPORT: { name: 'رياضة', symbol: { ios: 'soccerball', android: 'sports_soccer', web: 'sports_soccer' } },
  FOOD: { name: 'أكل', symbol: { ios: 'fork.knife', android: 'restaurant', web: 'restaurant' } },
  MOVIES_AND_SERIES: { name: 'أفلام ومسلسلات', symbol: { ios: 'film', android: 'movie', web: 'movie' } },
  COUNTRIES_AND_CITIES: { name: 'بلاد ومدن', symbol: { ios: 'globe', android: 'public', web: 'public' } },
  SONGS: { name: 'أغاني', symbol: { ios: 'music.note', android: 'audiotrack', web: 'audiotrack' } },
  NATURE: { name: 'طبيعة', symbol: { ios: 'leaf', android: 'park', web: 'park' } },
  HISTORY: { name: 'تاريخ', symbol: { ios: 'book.closed', android: 'history', web: 'history' } },
  TECH: { name: 'تكنولوجيا', symbol: { ios: 'desktopcomputer', android: 'computer', web: 'computer' } },
  GENERAL: { name: 'معلومات عامة', symbol: { ios: 'lightbulb', android: 'lightbulb', web: 'lightbulb' } },
} as const satisfies Record<ActualBombCategory, BombCategoryDisplay>;

/** Same category labels as the web constants, with symbols instead of emoji. */
export const bombCategories = {
  ...actualBombCategories,
  RANDOM: { name: 'عشوائي', symbol: { ios: 'shuffle', android: 'shuffle', web: 'shuffle' } },
} as const satisfies Record<BombCategoryKey, BombCategoryDisplay>;

export const bombCategoryKeys = Object.keys(
  actualBombCategories,
) as ActualBombCategory[];

export function isBombCategory(value: string): value is ActualBombCategory {
  return (bombCategoryKeys as readonly string[]).includes(value);
}
