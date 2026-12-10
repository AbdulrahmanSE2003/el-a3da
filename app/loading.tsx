"use client"

import { Qa3daHeader } from "@/features/marketing/layout/Qa3daHeader"
import Image from "next/image"
import loadingIllu from "@/public/images/illustrations/loading.png"
import { Qa3daFooter } from "@/features/marketing/layout/Qa3daFooter"
import { useState } from "react"
import { LightbulbIcon, Loader } from "lucide-react"

interface LoadingStateProps {
  tipText?: string
  homeHref?: string
  onHomeClick?: () => void
}

export const loadingTips = [
  "أحلى قعدة هي اللي كل واحد فيها مشارك.",
  "مش لازم تكون محترف ألعاب عشان تكسب المتعة.",
  "جرّبوا لعبة جديدة كل قعدة، يمكن تكتشفوا المفضلة عندكم.",
  "أحيانًا أبسط سؤال بيعمل أطول نقاش!",
  "خليك مستعد.. صاحبك ممكن يفاجئك بإجابة غير متوقعة.",
  "متاخدوش المنافسة بجدية زيادة.. إحنا هنا عشان ننبسط.",
  "غيّروا الأدوار عشان كل واحد ياخد فرصته.",
  "أحلى تحدي هو اللي يخلي الكل يضحك.",
  "قعدة فيها صحابك أحلى من أي قعدة لوحدك.",
  "كل لعبة وليها جو.. اختاروا اللي يناسب مودكم.",
  "مش كل مرة لازم تلعبوا نفس اللعبة.",
  "لمّ صحابك وخلي القعدة تبدأ.",
  "الضحك مش محتاج فايز وخسران.",
  "كل قعدة جديدة فرصة لحكاية جديدة.",
  "بنجهزلك القعدة.. متستعجلش علينا 😂",
  "صاحبك اللي بيقول «آخر جيم» غالبًا بيكدب.",
  "جاري تجهيز سبب جديد للضحك.",
  "ثانية واحدة.. الحماس بيتجهز!",
  "لو صاحبك كسب، متنساش تراجع قواعد اللعبة 👀",
  "التحميل قرب يخلص.. جهّز أعصابك!",
  "متنساش تعمل حساب عشان تستمتع بكل مميزات القعدة.",
]

const SPINNER_DOTS = Array.from({ length: 12 }, (_, index) => index)

export default function LoadingState({
  homeHref = "/",
  onHomeClick,
}: LoadingStateProps) {
  const [radnomIdx] = useState(() => {
    return Math.floor(Math.random() * loadingTips.length)
  })

  const tipText = loadingTips[radnomIdx]

  return (
    <section
      aria-busy="true"
      aria-live="polite"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-x-clip bg-paper-warm"
    >
      <Qa3daHeader homeHref={homeHref} onHomeClick={onHomeClick} />
      <main className="relative z-10 mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-4 pt-2 pb-24 text-center sm:px-6 sm:pb-28">
        <Image
          src={loadingIllu}
          alt="جاري التحميل"
          className="mb-5 w-full max-w-[320px] object-contain select-none sm:mb-6 sm:max-w-102.5"
        />

        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">
          جاري التحميل...
        </h1>

        <p className="mt-1.5 text-sm font-semibold text-ink-soft sm:text-base">
          لحظات ونكون جاهزين!
        </p>

        <div className="my-5 flex items-center justify-center sm:my-6">
          <Loader className={`size-8 animate-spin stroke-accent-theme`} />
        </div>
        <aside className="flex w-full max-w-md items-center gap-3.5 rounded-xl border border-border bg-secondary/85 px-4 py-3 text-right shadow-md sm:px-5 sm:py-3.5">
          <div className="rounded-qa3da flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent/40 text-ink-glow shadow-sm">
            <LightbulbIcon className="h-5 w-5" />
          </div>
          <p className="mt-0.5 text-sm leading-relaxed font-medium text-ink sm:text-[13px]">
            {tipText}
          </p>
        </aside>
      </main>
      <Qa3daFooter />
    </section>
  )
}

function LoadingSpinner() {
  return (
    <div className="my-5 flex items-center justify-center sm:my-6">
      <div
        role="status"
        aria-label="جاري التحميل"
        className="relative h-11 w-11 animate-spin sm:h-12 sm:w-12"
        style={{ animationDuration: "1.4s" }}
      >
        {SPINNER_DOTS.map((index) => (
          <span
            key={index}
            style={{
              transform: `rotate(${index * 30}deg) translateY(-18px)`,
              opacity: 0.25 + (index / SPINNER_DOTS.length) * 0.75,
            }}
            className={`absolute top-1/2 left-1/2 -mt-1 -ml-1 rounded-full bg-accent-theme ${index >= 9 ? "h-2.5 w-2.5" : "h-2 w-2"}`}
          />
        ))}
      </div>
    </div>
  )
}
