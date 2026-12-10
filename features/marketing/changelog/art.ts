import type { StaticImageData } from "next/image"

import amir from "@/public/images/amir.png"
import bomb from "@/public/images/bomb.png"
import casino from "@/public/images/casino.png"
import ekni3ni from "@/public/images/ekni3ni.png"
import heroIllustration from "@/public/images/hero-illustration.png"
import storyIllustration from "@/public/images/story.png"

export type ChangelogArt = {
  /** Omit the source to render the loud "missing art" placeholder. */
  src?: StaticImageData | string
  alt: string
  slot: string
  unoptimized?: boolean
}

/**
 * Per-version artwork for the changelog timeline.
 * Slots without `src` are intentionally visible TODOs.
 */
export const changelogArt: Record<string, ChangelogArt> = {
  "2.3.0": {
    src: "/characters/abo_omar_idle.gif",
    alt: "أبو عمر — شخصية القعدة الجديدة",
    slot: "changelog-abo-omar",
    unoptimized: true,
  },
  "2.2.0": {
    alt: "نظام أصوات جديد",
    slot: "changelog-sounds-2-2-0",
  },
  "2.1.0": {
    src: bomb,
    alt: "لعبة القنبلة",
    slot: "changelog-bomb",
  },
  "2.0.0": {
    alt: "ثيمات القعدة الجديدة",
    slot: "changelog-themes-2-0-0",
  },
  "1.4.1": {
    alt: "تحسينات الاستقرار",
    slot: "changelog-stability-1-4-1",
  },
  "1.4.0": {
    src: casino,
    alt: "كازينو الألعاب",
    slot: "changelog-casino",
  },
  "1.3.0": {
    src: ekni3ni,
    alt: "لعبة إقنعني",
    slot: "changelog-ekni3ni",
  },
  "1.2.0": {
    src: amir,
    alt: "أدلة الاستخدام",
    slot: "changelog-guides-1-2-0",
  },
  "1.1.0": {
    src: heroIllustration,
    alt: "نظام المحتوى العشوائي",
    slot: "changelog-random-content",
  },
  "1.0.0": {
    src: storyIllustration,
    alt: "أول إصدار من القعدة",
    slot: "changelog-launch",
  },
}
