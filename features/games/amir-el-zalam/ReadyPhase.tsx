import { Smartphone, Users, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { AmirGameState } from "@/games/amir-el-zalam/types"

interface ReadyPhaseProps {
  game: AmirGameState
  onChange: (game: AmirGameState) => void
}

const ReadyPhase = ({ game, onChange }: ReadyPhaseProps) => {
  const handleContinue = () => {
    onChange({
      ...game,
      phase: "mafia",
    })
  }

  return (
    <div className="flex w-full flex-col gap-6">
      {/* Header */}
      <div className="border-b border-ink/10 pb-5">
        <p className="text-[10px] tracking-widest text-copper">
          EVERYONE READY?
        </p>

        <h2 className="mt-3 text-3xl leading-snug font-extrabold text-ink">
          رجّع الموبايل لصاحب القعدة
        </h2>

        <p className="mt-2 text-sm leading-7 text-ink-soft">
          كل اللاعبين عرفوا أدوارهم؟ سلّم الموبايل للهوست عشان تبدأ الجولة.
        </p>
      </div>

      {/* Handoff Card */}
      <div className="flex flex-col items-center rounded-md border border-ink/15 bg-paper-warm p-8">
        <div className="flex items-center justify-center rounded-full border border-ink/10 bg-paper p-5">
          <Smartphone size={42} strokeWidth={1.8} className="text-copper" />
        </div>

        <h3 className="mt-6 text-center text-xl font-extrabold text-ink">
          الموبايل مع الهوست دلوقتي
        </h3>

        <p className="mt-3 max-w-sm text-center text-sm leading-7 text-ink-soft">
          اتأكد إن كل اللاعبين بعيد عن الشاشة ومحدش عارف أدوار غيره.
        </p>

        <div className="mt-6 flex w-full items-center justify-center gap-2 border-t border-ink/10 pt-5">
          <Users size={18} className="text-copper" />

          <span className="text-xs text-ink-soft">
            مستعدين؟ اللعبة هتبدأ دلوقتي
          </span>
        </div>
      </div>

      {/* Continue */}
      <Button onClick={handleContinue} className="w-full">
        ابدأ جولة المافيا
        <ArrowLeft size={18} />
      </Button>
    </div>
  )
}

export default ReadyPhase
