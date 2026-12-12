import { BookOpen, Info } from "lucide-react"
import { AppDialog } from "./AppDialog"
import { ReactNode } from "react"
import { useSound } from "@/lib/sounds"

const GenericGuide = ({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  children: ReactNode
}) => {
  const { play } = useSound()

  const handleClick = () => {
    play("uiClick")
  }

  const triggerButton = (
    <button
      onClick={handleClick}
      className="group flex size-10 items-center justify-center rounded-xl border-2 border-ink bg-paper shadow-[2px_2px_0_var(--color-ink)] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
    >
      <BookOpen
        className="size-5 text-ink transition-transform group-hover:scale-110 group-hover:text-copper"
        strokeWidth={2}
      />
    </button>
  )

  return (
    <AppDialog
      onOpenChange={handleClick}
      trigger={triggerButton}
      title={
        <>
          <Info className="size-6 text-copper" />
          {title}
        </>
      }
      subtitle={subtitle}
    >
      {children}
    </AppDialog>
  )
}

export default GenericGuide
