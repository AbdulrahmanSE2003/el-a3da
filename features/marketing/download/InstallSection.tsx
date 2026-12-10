"use client"

import { Apple, Download, MoreVertical, Plus, Share, Smartphone, Sparkles } from "lucide-react"

import { CurveTop } from "../shared/Decor"
import { Eyebrow } from "../shared/Eyebrow"
import { Reveal } from "../shared/Reveal"
import InstallSteps from "./InstallSteps"

const iosSteps = [
  { icon: Share, text: "افتح القعدة في Safari واضغط على زر المشاركة" },
  { icon: Plus, text: 'اختار "إضافة إلى الشاشة الرئيسية" (Add to Home Screen)' },
  { icon: Smartphone, text: "اضغط إضافة — وهتلاقي القعدة على شاشتك الرئيسية" },
]

const androidSteps = [
  { icon: MoreVertical, text: "افتح القعدة في Chrome واضغط على القائمة (⋮)" },
  { icon: Download, text: 'اختار "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية"' },
  { icon: Smartphone, text: "اضغط تثبيت — وخلاص، القعدة بقت تطبيق" },
]

export default function InstallSection() {
  return (
    <section
      id="install"
      className="relative scroll-mt-24 bg-rose-gold/70 px-6 py-20 lg:px-10 dark:bg-card"
    >
      <CurveTop tone="text-rose-gold/70 dark:text-card" />

      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <Eyebrow>التثبيت</Eyebrow>
          <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight text-ink sm:text-4xl">
            ثبّتها في ثانية… من غير متجر.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-8 text-ink-soft sm:text-base">
            القعدة بتشتغل كتطبيق ويب (PWA). ثبّتها على شاشتك الرئيسية وافتحها زي
            أي تطبيق تاني.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Reveal delay={0.05}>
            <InstallSteps
              platform="iPhone"
              browser="Safari"
              icon={Apple}
              steps={iosSteps}
            />
          </Reveal>

          <Reveal delay={0.12}>
            <InstallSteps
              platform="Android"
              browser="Chrome"
              icon={Smartphone}
              steps={androidSteps}
            />
          </Reveal>
        </div>

        <Reveal delay={0.18}>
          <div className="mt-5 flex flex-col items-start gap-3 rounded-[1.75rem] border border-copper/25 bg-card/80 p-5 sm:flex-row sm:items-center">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-accent-theme/20 text-copper">
              <Sparkles className="size-5" strokeWidth={2} />
            </span>
            <p className="text-sm leading-7 font-bold text-ink-soft">
              بتفتح من الكمبيوتر؟ مفيش مشكلة — القعدة شغالة على المتصفح على طول،
              وكل اللي محتاجه زرار واحد: ابدأ القعدة.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
