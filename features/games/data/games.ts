import { GameTheme } from "../lib/gameTheme"

export type GameIconName = "dices" | "bomb" | "mic" | "ghost" | "glasses"
export type GameMode = "solo" | "duo" | "multi"
export interface GameItem {
  id: string
  title: string
  description: string
  status: "متاحة" | "لسه عالرمالة⏳"
  iconName: GameIconName
  href?: string
  theme: GameTheme
  isRecommended?: boolean
  isNew?: boolean
}

export const GAMES_LIST: GameItem[] = [
  {
    id: "casino",
    title: "كافيه الألعاب",
    description: "تحدي معلومات وعصر دماغ.. مين فيكم هيقفل اللعبة؟ 💡",
    status: "متاحة",
    iconName: "dices",
    isRecommended: true,
    href: "/platform/games/casino",
    theme: "nordic",
  },
  {
    id: "bomb",
    title: "قنبلة",
    description:
      "جاوب بسرعة وسلّم الموبايل للي بعدك قبل ما القنبلة تفرقع في وشك! 💣🔥",
    status: "متاحة",
    iconName: "bomb",
    href: "/platform/games/bomb",
    theme: "sunset",
    isNew: true,
  },
  {
    id: "ekni3ni",
    title: "إقنعني",
    description: "دورك تقنعهم بأي حاجة، مهما كانت هبلة 🎤",
    status: "متاحة",
    iconName: "mic",
    href: "/platform/games/ekni3ni",
    theme: "midnight",
  },
  {
    id: "amir-el-zalam",
    title: "أمير الظلام",
    description: "مين الذكي اللي هيقفش المافيا قبل ما يدوّخوا القعدة؟ 🕵️‍♂️",
    status: "متاحة",
    iconName: "ghost",
    href: "/platform/games/amir-el-zalam",
    theme: "dark",
  },
  {
    id: "bekasa",
    title: "بكاسة",
    description: "لعبة جديدة بتستوي ونازلة تظبط الكلام قريب! 🎯",
    status: "لسه عالرمالة⏳",
    iconName: "glasses",
    theme: "emerald",
  },
]

export type GameItemWithMode = GameItem & {
  mode?: GameMode
}

export const GAME_MODES = {
  solo: {
    title: "ألعاب فردية",
    subtitle: "اختبر نفسك، ونافس قدراتك.",
    description: "تحديات فردية تختبر ذكاءك وسرعة بديهتك.",
    icon: "user",
    href: "/games/solo",
  },
  duo: {
    title: "ألعاب ثنائية",
    subtitle: "المنافسة أحلى لما تكون بين اتنين.",
    description: "تحديات ومواجهات مباشرة بين لاعبين.",
    icon: "users",
    href: "/games/duo",
  },
  multi: {
    title: "ألعاب جماعية",
    subtitle: "كل ما الشلة تكبر، المتعة تزيد.",
    description: "ألعاب تجمع الكل وتحوّل القعدة لمنافسة.",
    icon: "users-round",
    href: "/games/multi",
  },
} as const

export type GameModeKey = keyof typeof GAME_MODES

export const GAMES = GAMES_LIST as GameItemWithMode[]

export function getGamesByMode(mode: GameModeKey) {
  return GAMES.filter((game) => (game.mode ?? "multi") === mode)
}
