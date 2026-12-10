"use client"

import joystickIllustration from "@/public/images/illustrations/joystick2.png"
import {
  ANDROID_APK_URL,
  CTA_LABELS,
  HAS_ANDROID_APK,
  MARKETING_LINKS,
} from "@/lib/marketing/config"

import { DarkCta } from "../shared/DarkCta"
import { MotionArt } from "../shared/MotionArt"

export default function DownloadCta() {
  const primary = HAS_ANDROID_APK
    ? { href: ANDROID_APK_URL ?? "#android", label: CTA_LABELS.androidDownload }
    : { href: MARKETING_LINKS.play, label: CTA_LABELS.webTrial }

  const secondary = HAS_ANDROID_APK
    ? { href: MARKETING_LINKS.play, label: CTA_LABELS.webTrial }
    : { href: "#android", label: "طريقة التثبيت" }

  return (
    <DarkCta
      eyebrow="جاهز تبدأ القعدة؟"
      title="خد القعدة معاك."
      description="تطبيق الأندرويد للألعاب المدعومة من غير إنترنت، والويب للتجربة السريعة. اختار اللي يناسبك."
      primary={primary}
      secondary={secondary}
      art={
        <MotionArt
          src={joystickIllustration}
          alt="دراع ألعاب القعدة"
          reveal={false}
          variant="bob"
          duration={6.5}
          sizes="288px"
          className="size-60 xl:size-72"
        />
      }
    />
  )
}
