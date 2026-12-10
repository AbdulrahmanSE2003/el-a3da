"use client"

import { HomeIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import LogoDark from "@/public/images/app-icon.jpeg"
import { Button } from "@/components/ui/button"

interface Qa3daHeaderProps {
  homeHref?: string
  onHomeClick?: () => void
  logoSrc?: string
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"

export function Qa3daHeader({ homeHref = "/", onHomeClick }: Qa3daHeaderProps) {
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
          src={LogoDark}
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
