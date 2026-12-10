"use client"

import { motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "../../../components/ui/button"

const container = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
      staggerChildren: 0.13,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
}

const CTA = () => {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-12">
      {/* Organic section transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-8 z-30 overflow-hidden text-background sm:-top-14"
      >
        <svg
          viewBox="0 0 1440 120"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block h-10 w-full rotate-180 sm:h-16 lg:h-20"
        >
          <path
            fill="currentColor"
            d="M0 0 H1440 V48 C1320 55 1240 78 1100 76 C930 74 850 36 680 42 C500 48 410 92 240 88 C140 86 65 65 0 72 Z"
          />
        </svg>
      </div>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="shadow-brutal relative isolate flex min-h-104 flex-col items-center justify-center overflow-hidden rounded-4xl border border-copper/40 bg-ink px-6 py-20 text-center text-background lg:px-10 dark:border-rose-gold/30 dark:bg-card dark:text-foreground"
      >
        {/* Decorative rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
            className="absolute -top-44 -right-32 size-96 rounded-full border border-accent/20"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 110, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-48 -left-32 size-96 rounded-full border border-rose-gold/20"
          />
          <div className="absolute top-1/2 right-1/2 size-72 translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-theme/10 blur-[100px]" />
        </div>

        <motion.div variants={item}>
          <span className="inline-flex rounded-full border border-accent-theme/30 bg-accent-theme/10 px-4 py-1.5 text-xs font-bold text-accent-theme">
            القعدة مستنياك
          </span>
        </motion.div>

        <motion.h2
          variants={item}
          className="mt-6 text-3xl font-black tracking-tight text-accent-theme sm:text-4xl lg:text-5xl"
        >
          جاهز تكون جزء من القعدة؟
        </motion.h2>

        <motion.p
          variants={item}
          className="mx-auto mt-5 max-w-md text-base leading-8 text-background/75 sm:text-lg dark:text-muted-foreground"
        >
          حمل الأبلكيشن دلوقتي وابدأ قعدتك مع الشباب.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-9 flex flex-wrap justify-center gap-3"
        >
          <Button
            variant="marketing"
            asChild
            className="text-accent-theme-foreground rounded-full border border-accent-theme bg-accent-theme px-6 transition-colors hover:bg-accent-theme/90"
          >
            <Link href="/download">
              حمل القعدة
              <ArrowLeft className="size-4" />
            </Link>
          </Button>

          <Button
            variant="marketing"
            asChild
            className="rounded-full border border-background/25 bg-transparent px-6 text-background transition-colors hover:border-rose-gold hover:bg-background/10 dark:border-border dark:text-foreground dark:hover:bg-secondary"
          >
            <Link href="/about">اعرف القعدة</Link>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default CTA
