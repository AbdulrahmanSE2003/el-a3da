import { Button } from "@/components/ui/button"
import { ArrowRight, Trash } from "lucide-react"
import Link from "next/link"
import { useSound } from "@/lib/sounds"

const PlayersActions = ({
  clearPlayers,
  href = "/platform",
}: {
  clearPlayers: () => void
  href: string
}) => {
  const { play } = useSound()
  const handleClearPlayers = () => {
    play("uiClick")
    clearPlayers()
  }
  const handleNavigate = () => {
    play("uiClick")
  }
  return (
    <div className="mt-3 flex flex-col gap-3">
      <Button variant={"destructive"} onClick={handleClearPlayers}>
        <Trash />
        فركش القعدة
      </Button>
      <Button variant={"default"} asChild onClick={handleNavigate}>
        <Link href={href}>
          <ArrowRight />
          يلا نلعب
        </Link>
      </Button>
    </div>
  )
}

export default PlayersActions
