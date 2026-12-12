import { Sparkles, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { PartyPlayer } from "@/store/party-store"

interface RevealedPhaseProps {
  seller: PartyPlayer
  onStartQuestions: () => void
}

export function RevealedPhase({
  seller,
  onStartQuestions,
}: RevealedPhaseProps) {
  return (
    <div className="flex flex-1 flex-col gap-3 px-6">
      {/* Header */}
      <div className="flex flex-col items-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-copper/10">
          <Sparkles size={22} className="text-copper" />
        </div>

        <p className="text-sm font-bold text-ink-soft/60">
          وقع الاختيار على...
        </p>
      </div>

      {/* Player Card */}
      <div className="flex flex-1 flex-col justify-center">
        <div className="relative overflow-hidden rounded border-2 border-ink bg-paper-warm p-3">
          {/* Name */}
          <div className="flex flex-col items-center justify-center px-4 py-12">
            <p className="mb-4 text-xs font-bold text-ink-soft/60">
              الشخص المختار هو
            </p>

            <h2 className="line-clamp-2 text-center text-4xl leading-relaxed font-black break-words text-ink">
              {seller.name}
            </h2>

            <div className="mt-6 h-1 w-12 rounded-full bg-copper" />
          </div>

          {/* Bottom label */}
          <div className="border-t border-ink/10 py-4">
            <p className="text-center text-xs font-medium text-ink-soft/60">
              الليلة الأضواء كلها عليك 👀
            </p>
          </div>
        </div>

        {/* Supporting text */}
        <p className="mt-6 text-center text-sm leading-6 text-ink-soft/60">
          استعد... الدور عليك، والباقي مستني يشوف هتعمل إيه.
        </p>
      </div>

      {/* CTA */}
      <Button
        variant="secondary"
        size="lg"
        onClick={onStartQuestions}
        className="w-full gap-2"
      >
        <ArrowRight size={20} />
        <span className="text-base font-bold">يلا نبدأ</span>
      </Button>
    </div>
  )
}
