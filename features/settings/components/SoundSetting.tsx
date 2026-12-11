"use client"

import { Switch } from "@/components/ui/switch"
import { useSound } from "@/lib/sounds"
import { Volume1, Volume2 } from "lucide-react"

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
  const {
    settings: { enabled, volume, uiClickEnabled },
    setEnabled,
    setVolume,
    play,
    updateSettings,
  } = useSound()

  const activePreset = resolveVolumePreset(volume)

  const handleMasterToggle = (checked: boolean) => {
    setEnabled(checked)
  }

  const handleVolumeLevel = (level: number) => {
    setVolume(level)
    play("flip")
  }

  const handleUiClickToggle = (enabled: boolean) => {
    updateSettings({ uiClickEnabled: enabled })
    if (enabled) {
      play("uiClick")
    }
  }

  return (
    <section className="flex flex-col gap-2" dir="rtl">
      <p className="text-xs font-semibold text-ink-soft">
        تحكم في مؤثرات القعدة عشان الجو يظبط على مزاجك.
      </p>

      <div className="flex flex-col gap-4 rounded-md border-2 border-ink bg-card p-4 shadow-[4px_4px_0_var(--color-ink)]">
        {/* Master sound effects toggle */}
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0 text-start">
            <p className="text-sm font-extrabold text-foreground">
              المؤثرات الصوتية
            </p>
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

        <hr className="border-border" />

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
                  onClick={() => handleVolumeLevel(preset.level)}
                  className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-md border-2 px-3 py-2 text-xs font-extrabold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                    isSelected
                      ? "border-primary bg-primary/15 text-primary"
                      : "border-border bg-paper-warm/40 text-foreground hover:border-ink-soft"
                  }`}
                >
                  <span className={`flex items-center gap-1.5`}>
                    {preset.label === "هادئ" ? (
                      <Volume1 className={`size-4`} />
                    ) : (
                      <Volume2 className={`size-4`} />
                    )}
                    {preset.label}{" "}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <hr className="border-border" />

        {/* UI button click sound toggle */}
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0 text-start">
            <p className="text-sm font-extrabold text-foreground">
              نقرات الأزرار
            </p>
            <p className="text-xs font-semibold text-ink-soft">
              تشغيل أو إيقاف صوت النقر عند الضغط على الأزرار
            </p>
          </div>

          <Switch
            checked={uiClickEnabled}
            id="ui-click-toggle"
            onCheckedChange={handleUiClickToggle}
            aria-label="نقرات الأزرار"
          />
        </div>
      </div>

      <p className="mt-1 text-xs font-semibold text-ink-soft">
        أصوات تفاعلية أثناء اللعب، موصى بتفعيلها للاستمتاع بتجربة القعدة كاملة.
      </p>
    </section>
  )
}
