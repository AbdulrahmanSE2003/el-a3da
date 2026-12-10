"use client"

import rocketIllustration from "@/public/images/illustrations/rocket.png"

import { CTA_LABELS, MARKETING_LINKS } from "@/lib/marketing/config"

import { DarkCta } from "../shared/DarkCta"
import { MotionArt } from "../shared/MotionArt"

export default function ChangelogCta() {
  return (
    <DarkCta
      eyebrow="لسه في جديد"
      title="خليك جزء من الحكاية."
      description="افتح القعدة دلوقتي، أو نزّل التطبيق وخدها معاك. كل قعدة وليها حكاية."
      primary={{ href: MARKETING_LINKS.play, label: CTA_LABELS.play }}
      secondary={{ href: MARKETING_LINKS.download, label: CTA_LABELS.download }}
      art={
        <MotionArt
          src={rocketIllustration}
          alt="صاروخ القعدة"
          reveal={false}
          variant="float"
          duration={6.5}
          sizes="288px"
          className="size-60 xl:size-72"
        />
      }
    />
  )
}
