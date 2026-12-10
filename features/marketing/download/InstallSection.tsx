"use client"

import {
  ArrowDownToLine,
  Download,
  ShieldCheck,
  Smartphone,
} from "lucide-react"
import Link from "next/link"

import joystickIllustration from "@/public/images/illustrations/joystick.png"
import {
  ANDROID_APK_URL,
  CTA_LABELS,
  HAS_ANDROID_APK,
} from "@/lib/marketing/config"

import { CurveTop } from "../shared/Decor"
import { Eyebrow } from "../shared/Eyebrow"
import { MotionArt } from "../shared/MotionArt"
import { Reveal } from "../shared/Reveal"
import InstallSteps, { type InstallStep } from "./InstallSteps"

const androidSteps: InstallStep[] = [
  {
    icon: Download,
    text: "نزّل ملف APK من لينك التحميل الرسمي.",
  },
  {
    icon: ShieldCheck,
    text: "لو الموبايل سأل، اسمح بتثبيت التطبيقات من المصادر الخارجية.",
  },
  {
    icon: Smartphone,
    text: "افتح الملف، اضغط تثبيت، وابدأ القعدة.",
  },
]

export default function InstallSection() {
  return (
    <section
      id="install"
      className="relative scroll-mt-24 bg-rose-gold/70 px-6 py-20 lg:px-10 dark:bg-card"
    >
      <span id="android" className="sr-only" />
      <CurveTop tone="text-rose-gold/70 dark:text-card" />

      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <Eyebrow>تطبيق الأندرويد</Eyebrow>
          <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight text-ink sm:text-4xl">
            تثبيت مباشر… من غير متجر.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-8 text-ink-soft sm:text-base">
            تطبيق القعدة بيتوزّع كملف APK مباشر. نزّله من اللينك الرسمي بس،
            والألعاب المدعومة هتشتغل حتى من غير إنترنت.
          </p>
        </Reveal>

        <div className="mt-10 grid items-center gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <Reveal delay={0.05}>
            <InstallSteps
              platform="Android"
              browser="APK مباشر"
              icon={Smartphone}
              steps={androidSteps}
            />
          </Reveal>

          <Reveal delay={0.12} className="relative hidden md:block">
            <div className="relative mx-auto aspect-square w-full max-w-xs">
              <MotionArt
                src={joystickIllustration}
                alt="دراع ألعاب القعدة"
                reveal={false}
                variant="bob"
                duration={6}
                sizes="320px"
                className="size-full"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.18}>
          <div className="mt-6 flex flex-col items-start gap-4 rounded-[1.75rem] border border-copper/25 bg-card/80 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-7 font-bold text-ink-soft">
              {HAS_ANDROID_APK
                ? "اللينك الرسمي للتحميل جاهز. نزّل النسخة، وثبّتها على موبايلك."
                : "لينك تحميل الأندرويد الرسمي هيتحط هنا أول ما النسخة تبقى جاهزة. لحد ساعتها، جرّب القعدة على الويب."}
            </p>

            {HAS_ANDROID_APK ? (
              <Link
                href={ANDROID_APK_URL ?? "#android"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-copper/40 bg-copper/10 px-5 py-2.5 text-sm font-black text-copper transition-colors hover:bg-copper/20"
              >
                {CTA_LABELS.androidDownload}
                <ArrowDownToLine className="size-4" />
              </Link>
            ) : (
              <Link
                href="/platform"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-copper/40 bg-copper/10 px-5 py-2.5 text-sm font-black text-copper transition-colors hover:bg-copper/20"
              >
                {CTA_LABELS.webTrial}
              </Link>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.22}>
          <p className="mt-4 text-center text-xs leading-6 text-ink-soft">
            الحسابات والمزامنة والمتجر — لما تتاح — هتحتاج إنترنت. الويب كذلك
            بيحتاج إنترنت، ومش بيشتغل أوفلاين.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
