import { useEffect } from "react"
import { Flame, Trophy } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Confetti } from "@/components/ui/confitee"
import { useSound } from "@/lib/sounds"
import { cn } from "@/lib/utils"
import { PartyPlayer } from "@/store/party-store"

interface ResultPhaseProps {
  seller: PartyPlayer
  result: {
    convinced: number
    unconvinced: number
  }
  success: boolean
  onReset: () => void
}

export function ResultPhase({
  seller,
  result,
  success,
  onReset,
}: ResultPhaseProps) {
  const { play } = useSound()

  useEffect(() => {
    if (success) play("victory")
  }, [success, play])

  const Icon = success ? Trophy : Flame

  return (
    <div className="relative flex flex-1 flex-col justify-center gap-8 px-4">
      {/* Outcome */}
      <div className="flex flex-col items-center gap-4">
        <div
          className={cn(
            "flex h-24 w-24 items-center justify-center rounded-full border-2",
            success
              ? "border-emerald-600 bg-emerald-600/15"
              : "border-destructive bg-destructive/15"
          )}
        >
          <Icon
            size={44}
            className={success ? "text-emerald-600" : "text-destructive"}
          />
        </div>

        <div className="flex flex-col items-center gap-2">
          <h2 className="text-center text-3xl leading-snug font-black">
            {success ? "نجحت في الإقناع!" : "فشلت في الإقناع!"}
          </h2>

          <p className="text-center text-base text-muted-foreground">
            {success
              ? "واضح إنك عرفت تقنعهم بالكلام!"
              : "الكلام مقنعش حد.. جه وقت العقاب!"}
          </p>
        </div>
      </div>

      {/* Player */}
      <div className="flex flex-col items-center gap-1">
        <p className="text-sm text-muted-foreground">مقدم العرض</p>
        <p className="text-2xl font-black">{seller.name}</p>
      </div>

      {/* Votes */}
      <div className="flex gap-3">
        <div className="flex flex-1 flex-col items-center gap-2 rounded-xl border-2 border-emerald-600 bg-emerald-600/10 p-4">
          <span className="font-bold text-emerald-700">اقنعت</span>
          <span className="text-4xl font-black text-emerald-700">
            {result.convinced}
          </span>
        </div>

        <div className="flex flex-1 flex-col items-center gap-2 rounded-xl border-2 border-destructive/40 bg-destructive/10 p-4">
          <span className="font-bold text-destructive">مش مقتنع</span>
          <span className="text-4xl font-black text-destructive">
            {result.unconvinced}
          </span>
        </div>
      </div>

      {/* Consequence */}
      <div
        className={cn(
          "rounded-xl border-2 p-4",
          success
            ? "border-emerald-600/40 bg-emerald-600/10"
            : "border-destructive/40 bg-destructive/10"
        )}
      >
        <p className="text-center text-lg font-black">
          {success ? "أنت في الأمان 🎉" : "العقاب مستنيك 👀"}
        </p>

        <p className="mt-1 text-center text-sm text-muted-foreground">
          {success
            ? "عدّت على خير.. الجولة الجاية على لاعب تاني"
            : `${seller.name} هو اللي هيتعاقب بسبب فشل الإقناع`}
        </p>
      </div>

      <Button
        onClick={() => {
          play("uiClick")
          onReset()
        }}
        size="lg"
      >
        <span className="font-bold">
          {success ? "الجولة التالية" : "روح للعقاب"}
        </span>
      </Button>

      {/* Confetti on success — last child so it paints on top */}
      {success && <Confetti duration={4200} />}
    </div>
  )
}
