// Platform-safe mirror of the web source of truth:
// features/games/data/games.ts. Icons are kept as semantic names instead of
// importing lucide-react SVG components into React Native.

export type GameStatus = 'متاحة' | 'لسه عالرمالة⏳';
export type GameThemeKey = 'nordic' | 'sunset' | 'dark' | 'emerald';
export type GameIconName = 'dices' | 'bomb' | 'ghost' | 'glasses';

export interface GameItem {
  id: string;
  title: string;
  description: string;
  status: GameStatus;
  icon: GameIconName;
  href?: string;
  theme: GameThemeKey;
  isRecommended?: boolean;
  isNew?: boolean;
}

export const AVAILABLE_STATUS: GameStatus = 'متاحة';

export const GAMES_LIST: GameItem[] = [
  {
    id: 'casino',
    title: 'كافيه الألعاب',
    description: 'تحدي معلومات وعصر دماغ.. مين فيكم هيقفل اللعبة؟ 💡',
    status: 'متاحة',
    icon: 'dices',
    isRecommended: true,
    href: '/games/casino',
    theme: 'nordic',
  },
  {
    id: 'bomb',
    title: 'قنبلة',
    description: 'جاوب بسرعة وسلّم الموبايل للي بعدك قبل ما القنبلة تفرقع في وشك! 💣🔥',
    status: 'متاحة',
    icon: 'bomb',
    href: '/games/bomb',
    theme: 'sunset',
    isNew: true,
  },
  {
    id: 'amir-el-zalam',
    title: 'أمير الظلام',
    description: 'مين الذكي اللي هيقفش المافيا قبل ما يدوّخوا القعدة؟ 🕵️‍♂️',
    status: 'متاحة',
    icon: 'ghost',
    href: '/games/amir-el-zalam',
    theme: 'dark',
  },
  {
    id: 'bekasa',
    title: 'بكاسة',
    description: 'لعبة جديدة بتستوي ونازلة تظبط الكلام قريب! 🎯',
    status: 'لسه عالرمالة⏳',
    icon: 'glasses',
    theme: 'emerald',
  },
];

export function isGameAvailable(game: GameItem): boolean {
  return game.status === AVAILABLE_STATUS && Boolean(game.href);
}

export function getGameById(id: string | undefined): GameItem | undefined {
  return GAMES_LIST.find((game) => game.id === id);
}
