"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ReactNode } from "react"
import { useSound } from "@/lib/sounds"

interface ScreenHeaderProps {
  href?: string
  label: string
  action?: ReactNode
}

const ScreenHeader = ({
  href = "/platform",
  label,
  action,
}: ScreenHeaderProps) => {
  const { play } = useSound()
  return (
    <header className="sticky top-0 z-20 mx-auto w-full max-w-xl border-b border-ink/10 bg-background/80 backdrop-blur-md">
      <div className="grid grid-cols-[2.25rem_1fr_2.25rem] items-center gap-3 px-4 py-3">
        <Link
          href={href}
          onClick={() => play("uiClick")}
          aria-label="رجوع"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-card text-ink shadow-xs transition-all duration-150 hover:border-ink/30 hover:bg-ink/5 focus-visible:ring-2 focus-visible:ring-ink/30 focus-visible:outline-none active:scale-95"
        >
          <ArrowRight className="h-4 w-4 stroke-[1.75]" />
        </Link>

        <h1 className="truncate text-center text-base font-bold tracking-tight text-ink">
          {label}
        </h1>

        <div className="flex h-9 w-9 items-center justify-end">{action}</div>
      </div>
    </header>
  )
}

export default ScreenHeader
