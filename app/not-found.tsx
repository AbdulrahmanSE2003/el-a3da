"use client"

import Link from "next/link"
import Image from "next/image"
import { Qa3daHeader } from "@/features/marketing/layout/Qa3daHeader"
import { HomeIcon } from "lucide-react"
import { Qa3daFooter } from "@/features/marketing/layout/Qa3daFooter"
import DotsPattern from "@/components/layout/DotsPattern"
import notFoundIllu from "@/public/images/illustrations/not-found.png"
import { Button } from "@/components/ui/button"

interface NotFoundStateProps {
  homeHref?: string
  onHomeClick?: () => void
}

const sectionClass =
  "relative flex min-h-screen w-full flex-col justify-between overflow-x-clip bg-paper-warm"

const primaryButtonClass = `inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-md transition-colors hover:bg-ink-soft active:scale-[0.98] sm:px-7 sm:py-3.5 sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`

export default function NotFoundState({
  homeHref = "/",
  onHomeClick,
}: NotFoundStateProps) {
  return (
    <section className={sectionClass}>
      <DotsPattern length={25} grid="grid-cols-5" />
      <Qa3daHeader homeHref={homeHref} onHomeClick={onHomeClick} />

      <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 pt-2 text-center sm:px-6">
        <Image
          priority
          src={notFoundIllu}
          alt="مشهد الصفحة غير الموجودة"
          className="mb-5 w-full max-w-85 object-contain select-none sm:mb-7 sm:max-w-120 md:max-w-120"
        />

        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">
          الصفحة مش موجودة!
        </h1>

        <p className="mt-2.5 max-w-md text-sm leading-relaxed font-medium text-ink-soft sm:text-base">
          يمكن تكون الصفحة اتحذفت،
          <br />
          أو الرابط غير صحيح.
        </p>

        <Button
          asChild
          variant={"marketing"}
          size={"sm"}
          className={`rounded-full`}
        >
          <Link href={homeHref} onClick={onHomeClick}>
            <HomeIcon className="h-4 w-4" />
            <span>العودة للرئيسية</span>
          </Link>
        </Button>
      </main>

      <Qa3daFooter />
    </section>
  )
}
