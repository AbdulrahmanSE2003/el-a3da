import { Button } from "@/components/ui/button"
import { ContentQuestion } from "@/lib/types"
import { PartyPlayer } from "@/store/party-store"
import { useSound } from "@/lib/sounds"

interface PunishmentPhaseProps {
  seller: PartyPlayer
  punishment: ContentQuestion
  onChangePunishment: () => void
  onFinish: () => void
}

export function PunishmentPhase({
  seller,
  punishment,
  onChangePunishment,
  onFinish,
}: PunishmentPhaseProps) {
  const { play } = useSound()
  const handleFinish = () => {
    play("uiClick")
    onFinish()
  }
  const handleChangePunishment = () => {
    play("uiClick")
    onChangePunishment()
  }
  return (
    <div className="flex flex-1 flex-col justify-center gap-8 px-4">
      {/* Header */}
      <div className="flex flex-col items-center gap-3">
        <span className="text-4xl">🔥</span>

        <h2 className="text-center text-3xl font-black">وقت العقاب!</h2>

        <p className="text-center text-muted-foreground">
          محاولتك في الإقناع فشلت.. وده وقت الحساب
        </p>
      </div>

      {/* Player */}
      <div className="flex flex-col items-center gap-1">
        <p className="text-sm text-muted-foreground">العقاب على</p>

        <p className="text-2xl font-black">{seller.name}</p>
      </div>

      {/* Punishment Card */}
      <div className="shadow-brutal rounded-2xl border-2 border-ink bg-paper-warm p-6">
        <p className="mb-3 text-center text-xs font-bold tracking-widest text-muted-foreground">
          YOUR PUNISHMENT
        </p>

        <p className="text-center text-2xl leading-9 font-black">
          {punishment.text}
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3">
        <Button onClick={handleFinish} size="lg" className="w-full">
          <span className="font-bold">نفذت العقاب!</span>
        </Button>

        <Button
          onClick={handleChangePunishment}
          variant="outline"
          size="lg"
          className="w-full"
        >
          <span className="font-bold">عقاب تاني</span>
        </Button>
      </div>
    </div>
  )
}
