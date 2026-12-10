"use client"

import playingIllustration from "@/public/images/illustrations/playing.png"

import { DarkCta } from "../shared/DarkCta"
import { MotionArt } from "../shared/MotionArt"

export default function AboutCta() {
  return (
    <DarkCta
      eyebrow="يلا نكمل القعدة مع بعض!"
      title="قعدتك الجاية تبدأ من هنا."
      description="افتح القعدة، اختار لعبتك، وسيب الباقي على الشلة."
      primary={{ href: "/platform", label: "ابدأ القعدة" }}
      secondary={{ href: "/download", label: "حمّل التطبيق" }}
      art={
        <MotionArt
          src={playingIllustration}
          alt="شخصية القعدة مسترخية على الكنبة وبتلعب"
          variant="sway"
          duration={6.5}
          sizes="288px"
          className="size-60 xl:size-72"
        />
      }
    />
  )
}
