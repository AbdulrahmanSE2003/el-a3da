"use client"

import socialIllustration from "@/public/images/illustrations/playing.png"
import { CTA_LABELS, MARKETING_LINKS } from "@/lib/marketing/config"

import { DarkCta } from "../shared/DarkCta"
import { MotionArt } from "../shared/MotionArt"

export default function CTA() {
  return (
    <DarkCta
      eyebrow="القعدة مستنياك"
      title="جاهز تكون جزء من القعدة؟"
      description="افتح القعدة، اختار لعبتك، وسيب الباقي على الشلة."
      primary={{ href: MARKETING_LINKS.play, label: CTA_LABELS.play }}
      secondary={{ href: MARKETING_LINKS.download, label: CTA_LABELS.download }}
      art={
        <MotionArt
          src={socialIllustration}
          alt="شخصية القعدة"
          variant="sway"
          duration={6.5}
          sizes="288px"
          className="size-80 xl:size-96"
        />
      }
    />
  )
}
