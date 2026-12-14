export type GameIconName = "dices" | "bomb" | "mic" | "ghost" | "glasses"
export type GameMode = "solo" | "duo" | "multi"
export interface GameItem {
  id: string
  title: string
  description: string
  status: "متاحة" | "لسه عالرمالة⏳"
  href?: string
  isRecommended?: boolean
  isNew?: boolean
  imageSrc: string
  mode?: GameMode
}

export const GAMES_LIST: GameItem[] = [
  {
    id: "casino",
    title: "كافيه الألعاب",
    description: "تحدي معلومات وعصر دماغ.. مين فيكم هيقفل اللعبة؟ 💡",
    status: "متاحة",
    isRecommended: true,
    imageSrc: "/images/cards/games/casino.jpg",
    href: "/platform/games/casino",
  },
  {
    id: "bomb",
    title: "قنبلة",
    description:
      "جاوب بسرعة وسلّم الموبايل للي بعدك قبل ما القنبلة تفرقع في وشك! 💣🔥",
    status: "متاحة",
    imageSrc: "/images/cards/games/bomb.jpg",
    href: "/platform/games/bomb",
  },
  {
    id: "ekni3ni",
    title: "إقنعني",
    description: "دورك تقنعهم بأي حاجة، مهما كانت هبلة 🎤",
    isNew: true,
    status: "متاحة",
    imageSrc: "/images/cards/games/ekni3ni.jpg",
    href: "/platform/games/ekni3ni",
  },
  {
    id: "amir-el-zalam",
    title: "أمير الظلام",
    description: "مين الذكي اللي هيقفش المافيا قبل ما يدوّخوا القعدة؟ 🕵️‍♂️",
    status: "متاحة",
    imageSrc: "/images/cards/games/amir.jpg",
    href: "/platform/games/amir-el-zalam",
  },
  {
    id: "bakasa",
    title: "بكاسة",
    description: "لعبة جديدة ونازلة تظبط الكلام قريب! 🎯",
    status: "لسه عالرمالة⏳",
    imageSrc: "/images/cards/games/bakasa.jpg",
  },
  {
    id: "mafioso",
    title: "مافيوسو",
    description: "لعبة جديدة ونازلة تظبط الكلام قريب! 🎯",
    status: "لسه عالرمالة⏳",
    imageSrc: "/images/cards/games/mafioso.png",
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
