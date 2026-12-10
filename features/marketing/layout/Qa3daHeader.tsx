"use client"

import Loading from "@/app/loading"
import { HomeIcon } from "lucide-react"
import { useTheme } from "next-themes"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"

import LogoLight from "@/public/images/app-icon-light.jpeg"
import LogoDark from "@/public/images/app-icon.jpeg"
import { Button } from "@/components/ui/button"

interface Qa3daHeaderProps {
  homeHref?: string
  onHomeClick?: () => void
  logoSrc?: string
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"

const homeButtonClass = `inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow-sm transition-colors hover:bg-ink-soft active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-sm ${focusRing}`

export function Qa3daHeader({ homeHref = "/", onHomeClick }: Qa3daHeaderProps) {
  const [mounted, setMounted] = useState(false)
  const { theme } = useTheme()

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])
  if (!mounted) return <Loading />
  const logoSrc = theme === "dark" ? LogoLight : LogoDark
  return (
    <header className="relative z-20 flex w-full flex-row-reverse items-center justify-between px-4 pt-4 sm:px-8 sm:pt-6">
      <Button
        variant={"marketing"}
        size={"sm"}
        className={`rounded-full text-xs`}
        asChild
      >
        <Link href={homeHref} onClick={onHomeClick}>
          <HomeIcon className="h-4 w-4 shrink-0" />
          <span>العودة للرئيسية</span>
        </Link>
      </Button>

      <Link
        href={homeHref}
        className={`group inline-flex items-center gap-2 text-left ${focusRing}`}
        aria-label="العودة إلى الرئيسية - القعدة Qa3da"
      >
        <Image
          src={logoSrc}
          alt="Qa3da"
          className="h-9 w-9 rounded-md object-contain sm:h-10 sm:w-10"
        />
        <div className="flex flex-col leading-none">
          <span className="text-base font-extrabold tracking-tight text-ink sm:text-lg">
            القعدة
          </span>
        </div>
      </Link>
    </header>
  )
}
