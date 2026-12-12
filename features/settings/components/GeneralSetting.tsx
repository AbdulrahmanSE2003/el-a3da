"use client"

import { useSound } from "@/lib/sounds"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

type ColorModeOption = {
  value: "system" | "light" | "dark"
  title: string
  description: string
}

const MODE_OPTIONS: ColorModeOption[] = [
  {
    value: "system",
    title: "اتباع النظام",
    description: "يتبع إعدادات الجهاز تلقائيًا (داكن أو فاتح).",
  },
  {
    value: "light",
    title: "الوضع الفاتح",
    description: "يضبط الوضع على فاتح دائمًا.",
  },
  {
    value: "dark",
    title: "الوضع الداكن",
    description: "يضبط الوضع على داكن دائمًا.",
  },
]

function GeneralSettings() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  const { play } = useSound()

  const handleClick = (value: "system" | "light" | "dark") => {
    setTheme(value)
    play("uiClick")
  }

  const activeMode = mounted ? theme : undefined

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1 text-start">
        <h2 className="text-lg font-black text-foreground">عام</h2>
        <p className="text-sm font-semibold text-ink-soft">
          إعدادات التطبيق الحالية.
        </p>
      </div>

      <div
        role="radiogroup"
        aria-label="وضع المظهر"
        className="flex flex-col gap-3 rounded-md border-2 border-ink bg-card p-3.5 shadow-[4px_4px_0_var(--color-ink)]"
      >
        {MODE_OPTIONS.map((option) => {
          const isSelected = activeMode === option.value

          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => handleClick(option.value)}
              className={`flex w-full cursor-pointer items-center justify-between gap-4 rounded-md border-2 px-4 py-3 text-start transition-colors ${
                isSelected
                  ? "border-primary bg-primary/10"
                  : "border-border/50 bg-paper-warm/40 hover:border-ink-soft"
              }`}
            >
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span
                  className={`text-sm font-extrabold ${
                    isSelected ? "text-primary" : "text-foreground"
                  }`}
                >
                  {option.title}
                </span>
                <span className="text-xs font-medium text-ink-soft">
                  {option.description}
                </span>
              </div>

              <span
                aria-hidden="true"
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                  isSelected ? "border-primary" : "border-ink-soft"
                }`}
              >
                {isSelected && (
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                )}
              </span>
            </button>
          )
        })}
      </div>

      <p className="text-xs leading-6 font-semibold text-ink-soft">
        الوضع الليلي ملوش دعوة بالثيم اللوني — ظبط ألوانك على كيفك! ✨
      </p>
    </section>
  )
}

export default GeneralSettings
