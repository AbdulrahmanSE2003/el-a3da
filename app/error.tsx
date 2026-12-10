"use client"

import Link from "next/link"
import { Qa3daFooter } from "@/features/marketing/layout/Qa3daFooter"
import { HomeIcon, RefreshCwIcon } from "lucide-react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Qa3daHeader } from "@/features/marketing/layout/Qa3daHeader"
import DotsPattern from "@/components/layout/DotsPattern"
import errorIllu from "@/public/images/illustrations/error.png"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { cn } from "cn"

interface ErrorProps {
  title?: string
  message?: string
  homeHref?: string
  onHomeClick?: () => void
  onRetry?: () => void
  retryLabel?: string
}

export default function Error({
  title = "حصلت مشكلة!",
  message = "حاول تاني بعد شوية، أو ارجع للرئيسية.",
  homeHref = "/",
  onHomeClick,
  retryLabel = "حاول تاني",
}: ErrorProps) {
  const router = useRouter()
  const [retrying, setRetrying] = useState(false)

  const handleRetry = () => {
    setRetrying(true)
    router.refresh()
    setRetrying(false)
  }
  return (
    <section
      role="alert"
      aria-live="assertive"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-x-clip bg-paper-warm"
    >
      <DotsPattern length={25} grid="grid-cols-5" />
      <Qa3daHeader homeHref={homeHref} onHomeClick={onHomeClick} />

      <main className="relative z-10 mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-4 pt-2 text-center sm:px-6">
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [1, -1, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="mb-6 w-full max-w-[320px] sm:mb-8 sm:max-w-102.5"
        >
          <Image
            src={errorIllu}
            alt="حدث خطأ"
            className="w-full object-contain select-none"
          />
        </motion.div>

        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2.5 max-w-md text-sm leading-relaxed font-medium text-ink-soft sm:text-base">
          {message}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
          <Button
            variant={"marketingOutline"}
            type="button"
            onClick={handleRetry}
            size={"sm"}
          >
            <RefreshCwIcon
              className={cn("h-4 w-4", retrying ? "animate-spin" : "")}
            />
            <span>{retryLabel}</span>
          </Button>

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
        </div>
      </main>

      <Qa3daFooter />
    </section>
  )
}
