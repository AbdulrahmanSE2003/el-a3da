"use client"

// components/ui/DownloadModal.tsx
import {
  Download,
  ExternalLink,
  Globe,
  LucideIcon,
  ShieldCheck,
  Smartphone,
} from "lucide-react"

import {
  ANDROID_APK_URL,
  CTA_LABELS,
  HAS_ANDROID_APK,
  MARKETING_LINKS,
} from "@/lib/marketing/config"

import { AppDialog } from "./AppDialog"
import { useSound } from "@/lib/sounds"

const androidSteps: AndroidStep[] = [
  { icon: "Download", text: "نزّل ملف APK من لينك التحميل الرسمي." },
  {
    icon: "ShieldCheck",
    text: "اسمح بتثبيت التطبيقات من المصادر الخارجية لو الموبايل سأل.",
  },
  { icon: "Smartphone", text: "افتح الملف واضغط تثبيت — وخلاص." },
]

type AndroidStepIcon = "Download" | "ShieldCheck" | "Smartphone"

interface AndroidStep {
  icon: AndroidStepIcon
  text: string
}

const ICONS_MAP: Record<AndroidStepIcon, LucideIcon> = {
  Download,
  ShieldCheck,
  Smartphone,
}

export function DownloadModal() {
  const { play } = useSound()

  const handleTriggerClick = () => {
    play("uiClick")
  }

  const trigger = (
    <button
      onClick={handleTriggerClick}
      className="group flex size-10 items-center justify-center rounded-xl border-2 border-ink bg-paper shadow-[2px_2px_0_var(--color-ink)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
    >
      <Download
        className="size-5 text-ink transition-transform group-hover:scale-110 group-hover:text-copper"
        strokeWidth={2}
      />
    </button>
  )
  return (
    <AppDialog
      trigger={trigger}
      title={
        <>
          <Download className="size-6 text-copper" />
          تحميل القعدة
        </>
      }
      subtitle="تطبيق الأندرويد للتجربة الكاملة"
    >
      <section className="flex flex-col gap-3 border-2 border-ink bg-ink p-5 shadow-[4px_4px_0_var(--color-copper)]">
        <p className="font-mono text-[10px] font-bold tracking-[0.25em] text-copper">
          ANDROID
        </p>
        <h3 className="text-base font-black text-paper">
          تطبيق القعدة للأندرويد
        </h3>
        <p className="text-xs leading-6 text-paper/60">
          الألعاب المدعومة بتشتغل من غير إنترنت. التحميل مباشر APK، من غير متجر.
        </p>

        {HAS_ANDROID_APK ? (
          <a
            href={ANDROID_APK_URL ?? "#android"}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => play("uiClick")}
            className="mt-1 inline-flex items-center justify-center gap-2 border-2 border-copper bg-copper px-4 py-2.5 text-xs font-black text-ink transition-colors hover:bg-accent-theme"
          >
            {CTA_LABELS.androidDownload}
            <ExternalLink className="size-3.5" />
          </a>
        ) : (
          <p className="mt-1 border border-paper/20 px-3 py-2 text-[11px] leading-5 font-bold text-paper/70">
            لينك التحميل الرسمي هيتحط هنا أول ما النسخة تبقى جاهزة.
          </p>
        )}
      </section>

      <section className="flex flex-col gap-3">
        <h3 className="flex items-center gap-2 text-base font-black text-copper">
          <Smartphone className="size-5 shrink-0" strokeWidth={2} />
          طريقة التثبيت
        </h3>
        <div className="flex flex-col gap-2">
          {androidSteps.map((step, i) => {
            const Icon = ICONS_MAP[step.icon]
            return (
              <div
                key={i}
                className="flex items-start gap-4 border-2 border-ink/15 bg-paper p-4 shadow-[2px_2px_0_var(--color-ink)]"
              >
                <span className="pt-0.5 font-mono text-xs font-black text-copper">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex items-start gap-3">
                  <Icon
                    className="mt-0.5 size-4 shrink-0 text-ink-soft"
                    strokeWidth={1.8}
                  />
                  <p className="text-xs font-bold">{step.text}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="flex flex-col gap-2 border-2 border-ink/15 bg-paper p-4">
        <h3 className="flex items-center gap-2 text-sm font-black text-ink">
          <Globe className="size-4 shrink-0 text-copper" strokeWidth={2} />
          أو جرّب على الويب
        </h3>
        <p className="text-xs leading-6 font-bold text-ink-soft">
          إنت بالفعل جوه منصة الويب. مفيش تثبيت PWA — سجّل الصفحة في المفضلة لو
          حبيت ترجع لها بسرعة. الويب بيحتاج إنترنت.
        </p>
        <a
          href={MARKETING_LINKS.play}
          className="text-xs font-black text-copper underline underline-offset-4"
          onClick={() => play("uiClick")}
        >
          {CTA_LABELS.play}
        </a>
      </section>
    </AppDialog>
  )
}
