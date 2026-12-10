"use client"

import { motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import illustration from "@/public/images/hero-illustration.png"
import { Button } from "@/components/ui/button"

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.14 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
}

const Hero = () => {
  return (
    <section className="mx-auto grid min-h-[80svh] max-w-7xl items-center gap-12 px-6 pt-10 pb-16 sm:grid-cols-2 lg:px-10">
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="max-w-2xl text-foreground"
      >
        <motion.div
          variants={item}
          className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card px-4 py-2 text-xs font-bold"
        >
          <span className="size-2 rounded-full bg-ink-glow" />
          كل قعدة وليها حكاية
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-5 text-6xl leading-tight font-black tracking-tight sm:text-7xl lg:text-8xl"
        >
          القعدة
          <br />
          <span className="text-ink-glow">بتبدأ هنا.</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-7 max-w-xl text-lg leading-9 text-muted-foreground sm:text-xl"
        >
          أبلكيشن الشلة، ألعاب، تحديات، مواضيع، ومتعة.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <Button
            asChild
            variant="marketing"
            className="rounded-full px-6 py-6.5 transition-transform duration-300 hover:-translate-y-1"
          >
            <Link href="/platform">
              ابدأ القعدة
              <ArrowLeft className="size-4 stroke-ink-glow" />
            </Link>
          </Button>

          <Button variant={"marketingOutline"} asChild>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-4 text-sm font-bold transition-all duration-300 hover:border-accent-theme hover:bg-accent-theme/10"
            >
              اعرف القعدة
            </Link>
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
        className="relative mx-auto aspect-square w-full max-w-xl"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative size-full"
        >
          <Image
            src={illustration}
            alt="القعدة - ألعاب وتحديات الأصدقاء"
            fill
            priority
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-contain"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
