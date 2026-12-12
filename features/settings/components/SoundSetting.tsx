"use client"

import { Volume1, Volume2 } from "lucide-react"

import { Switch } from "@/components/ui/switch"
import { useOptionalSound } from "@/lib/sounds"
import { cn } from "@/lib/utils"

type VolumePreset = "quiet" | "medium" | "loud"

const VOLUME_PRESETS: { value: VolumePreset; label: string; level: number }[] =
  [
    { value: "quiet", label: "هادئ", level: 0.35 },
    { value: "medium", label: "متوسط", level: 0.7 },
    { value: "loud", label: "عالي", level: 1 },
  ]

function resolveVolumePreset(volume: number): VolumePreset {
  if (volume <= 0.45) return "quiet"
  if (volume <= 0.85) return "medium"
  return "loud"
}

export function SoundSetting() {
  const sound = useOptionalSound()

  if (!sound) {
    return null
  }

  const {
    settings: { enabled, volume, uiClickEnabled },
    setEnabled,
    setVolume,
    play,
    updateSettings,
  } = sound

  const activePreset = resolveVolumePreset(volume)

  const handleMasterToggle = (checked: boolean) => {
    setEnabled(checked)
    if (checked) {
      window.setTimeout(() => play("uiClick"), 0)
    }
  }

  const handleVolumeLevel = (level: number) => {
    setVolume(level)
    uiClickEnabled ? play("uiClick") : play("flip")
  }

  const handleUiClickToggle = (nextUiClickEnabled: boolean) => {
    updateSettings({ uiClickEnabled: nextUiClickEnabled })
    if (nextUiClickEnabled) {
      play("uiClick")
    }
  }

  return (
    <section className="flex flex-col gap-2.5" >
      <h2 className="text-lg font-black text-foreground">الصوتيات</h2>

      <p className="text-xs font-semibold text-ink-soft">
        تحكم في مؤثرات القعدة عشان الجو يظبط على مزاجك.
      </p>

      <div className="shadow-brutal flex flex-col gap-4 rounded-xl border-2 border-ink bg-paper-warm p-4">
        {/* Master sound effects toggle */}
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0 text-start">
            <label
              htmlFor="sound-effects-toggle"
              className="block cursor-pointer text-sm font-extrabold text-foreground"
            >
              المؤثرات الصوتية
            </label>
            <p className="text-xs font-semibold text-ink-soft">
              {enabled ? "المؤثرات مفعلة" : "المؤثرات متوقفة"}
            </p>
          </div>

          <Switch
            checked={enabled}
            id="sound-effects-toggle"
            onCheckedChange={handleMasterToggle}
            aria-label="المؤثرات الصوتية"
          />
        </div>

        <hr className="border-ink/15" />

        {/* Volume level presets */}
        <div className="flex flex-col gap-2">
          <span className="text-start text-xs font-bold text-ink-soft">
            مستوى الصوت
          </span>
          <div className="grid grid-cols-3 gap-2.5">
            {VOLUME_PRESETS.map((preset) => {
              const isSelected = activePreset === preset.value

              return (
                <button
                  key={preset.value}
                  type="button"
                  disabled={!enabled}
                  aria-pressed={isSelected}
                  onClick={() => handleVolumeLevel(preset.level)}
                  className={cn(
                    "flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 px-3 py-2 text-xs font-extrabold transition-all disabled:cursor-not-allowed disabled:opacity-50",
                    isSelected
                      ? "border-ink bg-primary/15 text-primary shadow-[2px_2px_0_var(--color-ink)]"
                      : "border-ink/20 bg-paper text-foreground hover:border-ink/50"
                  )}
                >
                  {preset.value === "quiet" ? (
                    <Volume1 className="size-4" />
                  ) : (
                    <Volume2 className="size-4" />
                  )}
                  <span>{preset.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <hr className="border-ink/15" />

        {/* UI button click sound toggle */}
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0 text-start">
            <label
              htmlFor="ui-click-toggle"
              className="block cursor-pointer text-sm font-extrabold text-foreground"
            >
              نقرات الأزرار
            </label>
            <p className="text-xs font-semibold text-ink-soft">
              تشغيل أو إيقاف صوت النقر عند الضغط على الأزرار
            </p>
          </div>

          <Switch
            checked={uiClickEnabled}
            disabled={!enabled}
            id="ui-click-toggle"
            onCheckedChange={handleUiClickToggle}
            aria-label="نقرات الأزرار"
          />
        </div>
      </div>

      <p className="text-xs font-semibold text-ink-soft">
        أصوات تفاعلية أثناء اللعب، موصى بتفعيلها للاستمتاع بتجربة القعدة كاملة.
      </p>
    </section>
  )
}
