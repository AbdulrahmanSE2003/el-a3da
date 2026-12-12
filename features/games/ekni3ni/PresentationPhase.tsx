import {
  Mic2,
  Users,
  Timer,
  Sparkles,
  Play,
  Megaphone,
  Zap,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { getAudienceRequirementLabel } from "./audience"
import { PartyPlayer } from "@/store/party-store"
import { ContentQuestion } from "@/lib/types"
import { useSound } from "@/lib/sounds"

interface PresentationPhaseProps {
  player: PartyPlayer
  sellingPoint: ContentQuestion
  playerCount: number
  onStart: () => void
}

export function PresentationPhase({
  player,
  sellingPoint,
  playerCount,
  onStart,
}: PresentationPhaseProps) {
  const { category, text, badgeLabel } = sellingPoint
  const { play } = useSound()
  const handleStart = () => {
    play("uiClick")
    onStart()
  }

  return (
    <div className="flex flex-1 flex-col">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-ink-soft/60">تحدي جديد</p>
          <h2 className="mt-1 text-2xl font-black text-ink">اقنعهم! 🎤</h2>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-copper/10">
          <Megaphone size={22} className="text-copper" />
        </div>
      </div>

      {/* Presenter */}
      <div className="mt-6 flex items-center rounded border border-copper/40 bg-paper-warm p-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-copper/10">
          <Mic2 size={23} className="text-copper" />
        </div>

        <div className="ms-3 flex-1">
          <p className="text-xs font-bold text-ink-soft/60">المايك مع</p>
          <p className="mt-1 text-lg font-extrabold text-ink">{player.name}</p>
        </div>

        <span className="rounded-full bg-copper/10 px-3 py-1.5 text-xs font-bold text-copper">
          المتحدث
        </span>
      </div>

      {/* Main Mission */}
      <div className="mt-5 overflow-hidden rounded border border-copper/40 bg-paper-warm p-6">
        <div className="flex items-center gap-2">
          <Sparkles size={17} className="text-copper" />
          <span className="text-xs font-bold">مهمتك النهارده</span>
        </div>

        <p className="mt-6 text-xl leading-snug font-black sm:text-3xl">
          اقنعهم إن...
        </p>

        <p className="mt-3 text-2xl leading-relaxed font-black text-copper sm:text-4xl">
          {text}
        </p>

        <div className="mt-7 h-px bg-paper-warm/15" />

        <div className="mt-5 flex items-center gap-2">
          <Users size={17} className="text-copper" />
          <span className="text-xs font-bold">مين لازم تقنع؟</span>
        </div>

        <p className="mt-2 text-lg font-bold">
          {getAudienceRequirementLabel(category, playerCount)}
        </p>
      </div>

      {/* Twist */}
      <div className="mt-5 rounded border border-copper/40 bg-paper-warm p-4">
        <div className="flex items-center gap-2">
          <Zap size={18} className="text-copper" />
          <span className="text-xs font-extrabold text-copper">
            بس خد بالك... عندك تحدي!
          </span>
        </div>

        <p className="mt-3 text-lg leading-7 font-bold text-ink">
          {badgeLabel ?? "من غير حكم"}
        </p>
      </div>

      {/* Timer & CTA */}
      <div className="mt-auto flex flex-col gap-5 pt-5">
        <div className="flex items-center justify-center gap-2">
          <Timer size={17} className="text-ink-soft/60" />
          <span className="text-sm font-bold text-ink-soft/60">
            معاك 60 ثانية تقنعهم
          </span>
        </div>

        <Button
          variant="secondary"
          size="lg"
          onClick={handleStart}
          className="w-full gap-2"
        >
          <Play size={19} />
          <span className="text-base font-extrabold">ابدأ المرافعة!</span>
        </Button>
      </div>
    </div>
  )
}
