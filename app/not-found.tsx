"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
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

export default function NotFoundState({
  homeHref = "/",
  onHomeClick,
}: NotFoundStateProps) {
  return (
    <section className={sectionClass}>
      <DotsPattern length={25} grid="grid-cols-5" />
      <Qa3daHeader homeHref={homeHref} onHomeClick={onHomeClick} />

      <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 pt-2 text-center sm:px-6">
        <motion.div
          animate={{ y: [0, -9, 0], rotate: [-1, 1, -1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="mb-5 w-full max-w-85 sm:mb-7 sm:max-w-120 md:max-w-120"
        >
          <Image
            priority
            src={notFoundIllu}
            alt="مشهد الصفحة غير الموجودة"
            className="w-full object-contain select-none"
          />
        </motion.div>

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
