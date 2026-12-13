"use client"

import { Check, Palette } from "lucide-react"

import { useQa3daTheme } from "@/components/qa3da-theme-provider"
import { useOptionalSound } from "@/lib/sounds"
import {
  QA3DA_ACCENT_THEME_META,
  QA3DA_ACCENT_THEMES,
  type Qa3daAccentTheme,
} from "@/lib/qa3da-theme"
import { cn } from "@/lib/utils"
import { labels } from "@/packages/design-tokens/src"
import { THEME_STYLES } from "../constants"

function AppearanceSection() {
  const { theme, setTheme, mounted } = useQa3daTheme()
  const sound = useOptionalSound()

  const handleClick = (value: Qa3daAccentTheme) => {
    sound?.play("uiClick")
    setTheme(value)
  }

  return (
    <section className="space-y-4" aria-labelledby="appearance-heading">
      <div className="flex items-center justify-between gap-3">
        <div className="space-y-1">
          <h2 id="appearance-heading" className="text-sm font-black text-ink">
            شكل القعدة
          </h2>

          <p className="text-xs leading-6 text-ink-soft">
            اختار المظهر والألوان اللي ترتاح لها وانت بتلعب.
          </p>
        </div>

        <div className="badge-pill flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1">
          <Palette className="size-4 stroke-primary" />
          <span className="text-xs font-bold text-primary">
            {labels[theme]}
          </span>
        </div>
      </div>

      {!mounted ? (
        <div className="grid grid-cols-1 gap-3" aria-hidden="true">
          {QA3DA_ACCENT_THEMES.map((value) => (
            <div
              key={value}
              className="h-28 animate-pulse rounded-2xl border-2 border-ink/15 bg-paper-warm"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {QA3DA_ACCENT_THEMES.map((value) => {
            const meta = QA3DA_ACCENT_THEME_META[value]
            const style = THEME_STYLES[value]
            const selected = theme === value

            return (
              <button
                key={value}
                type="button"
                onClick={() => handleClick(value)}
                aria-pressed={selected}
                className={cn(
                  "w-full cursor-pointer rounded-xl border-2 p-3 text-right transition-all outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2",
                  selected
                    ? "shadow-brutal border-ink bg-paper-warm"
                    : "border-ink/20 bg-paper hover:border-ink/50"
                )}
              >
                <div className="flex items-start gap-3">
                  {/* Mini Theme Preview */}
                  <div
                    aria-hidden="true"
                    className="flex h-22 w-24 shrink-0 flex-col justify-between rounded-xl border-2 p-2"
                    style={{
                      backgroundColor: style.surface,
                      borderColor: style.border,
                      boxShadow: style.shadow,
                      borderRadius: "0.5rem",
                    }}
                  >
                    <div className="flex items-center gap-1">
                      <span
                        className="size-2 rounded-full"
                        style={{
                          backgroundColor: style.accent,
                        }}
                      />
                      <span
                        className="h-1 w-7 rounded-full"
                        style={{
                          backgroundColor: style.foreground,
                          opacity: 0.8,
                        }}
                      />
                    </div>

                    <div className="space-y-1">
                      <div
                        className="h-1.5 w-full rounded-full"
                        style={{
                          backgroundColor: style.foreground,
                        }}
                      />
                      <div
                        className="h-1 w-2/3 rounded-full"
                        style={{
                          backgroundColor: style.muted,
                        }}
                      />
                    </div>

                    <div
                      className="h-2 w-8 rounded-full"
                      style={{
                        backgroundColor: style.accent,
                      }}
                    />
                  </div>

                  {/* Theme Details */}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-black text-ink">
                        {meta.label}
                      </span>

                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex size-6 shrink-0 items-center justify-center rounded-full border transition-opacity",
                          selected
                            ? "border-ink bg-copper text-paper opacity-100"
                            : "border-transparent opacity-0"
                        )}
                      >
                        <Check className="size-3.5 stroke-[2.5]" />
                      </span>
                    </div>

                    <p className="text-xs leading-5 text-ink-soft">
                      {meta.description}
                    </p>

                    <div className="flex items-center gap-1.5 pt-1">
                      {[style.surface, style.foreground, style.accent].map(
                        (color, idx) => (
                          <span
                            key={`${value}-swatch-${idx}`}
                            aria-hidden="true"
                            className="size-3.5 rounded-full border border-ink/20"
                            style={{
                              backgroundColor: color,
                            }}
                          />
                        )
                      )}
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      )}
    </section>
  )
}

export { AppearanceSection }
