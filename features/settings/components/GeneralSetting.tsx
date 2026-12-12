"use client"

import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"

import { useOptionalSound } from "@/lib/sounds"
import { cn } from "@/lib/utils"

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

const emptySubscribe = () => () => {}

function GeneralSettings() {
  const { theme, resolvedTheme, setTheme } = useTheme()
  const sound = useOptionalSound()

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  const handleClick = (value: ColorModeOption["value"]) => {
    sound?.play("uiClick")
    setTheme(value)
  }

  const activeMode = mounted ? (theme ?? "system") : undefined
  const resolvedLabel = mounted && resolvedTheme === "dark" ? "داكن" : "فاتح"

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2 text-start">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-black text-foreground">عام</h2>
          <p className="text-sm font-semibold text-ink-soft">
            إعدادات التطبيق الحالية.
          </p>
        </div>
      </div>

      <div
        role="radiogroup"
        aria-label="وضع المظهر"
        className="shadow-brutal flex flex-col gap-2.5 rounded-xl border-2 border-ink bg-paper-warm p-3.5"
      >
        {MODE_OPTIONS.map((option) => {
          const isSelected = activeMode === option.value

          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={Boolean(isSelected)}
              onClick={() => handleClick(option.value)}
              className={cn(
                "flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border-2 px-4 py-3 text-start transition-all outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2",
                isSelected
                  ? "border-ink bg-primary/10 shadow-[2px_2px_0_var(--color-ink)]"
                  : "border-ink/15 bg-paper hover:border-ink/40"
              )}
            >
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span
                  className={cn(
                    "text-sm font-extrabold",
                    isSelected ? "text-primary" : "text-foreground"
                  )}
                >
                  {option.title}
                </span>
                <span className="text-xs font-medium text-ink-soft">
                  {option.value === "system" && mounted
                    ? `يتبع إعدادات الجهاز تلقائيًا (الوضع الحالي: ${resolvedLabel}).`
                    : option.description}
                </span>
              </div>

              <span
                aria-hidden="true"
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                  isSelected ? "border-primary" : "border-ink/40"
                )}
              >
                {isSelected && (
                  <span className="size-2.5 rounded-full bg-primary" />
                )}
              </span>
            </button>
          )
        })}
      </div>

      <p className="text-xs leading-6 font-semibold text-ink-soft">
        الوضع الليلي ملوش دعوة بالثيم اللوني — ظبط ألوانك على كيفك!
      </p>
    </section>
  )
}

export default GeneralSettings
