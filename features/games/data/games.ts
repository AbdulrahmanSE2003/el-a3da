import { Bomb, Dices, Ghost, Glasses, LucideIcon, Mic2Icon } from "lucide-react"
import { GameTheme } from "../lib/gameTheme"

export interface GameItem {
  id: string
  title: string
  description: string
  status: "متاحة" | "لسه عالرمالة⏳"
  icon: LucideIcon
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
    icon: Dices,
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
    icon: Bomb,
    href: "/platform/games/bomb",
    theme: "sunset",
    isNew: true,
  },
  {
    id: "ekni3ni",
    title: "إقنعني",
    description: "دورك تقنعهم بأي حاجة، مهما كانت هبلة 🎤",
    status: "متاحة",
    icon: Mic2Icon,
    href: "/platform/games/ekni3ni",
    theme: "midnight",
  },
  {
    id: "amir-el-zalam",
    title: "أمير الظلام",
    description: "مين الذكي اللي هيقفش المافيا قبل ما يدوّخوا القعدة؟ 🕵️‍♂️",
    status: "متاحة",
    icon: Ghost,
    href: "/platform/games/amir-el-zalam",
    theme: "dark",
  },
  {
    id: "bekasa",
    title: "بكاسة",
    description: "لعبة جديدة بتستوي ونازلة تظبط الكلام قريب! 🎯",
    status: "لسه عالرمالة⏳",
    icon: Glasses,
    theme: "emerald",
  },
]
