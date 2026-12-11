"use client"

import { motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { CurveTop } from "./Decor"

type CtaLink = { href: string; label: string }

type DarkCtaProps = {
  eyebrow?: string
  title: ReactNode
  description: string
  primary: CtaLink
  secondary?: CtaLink
  /** Optional illustration (icon composition) shown beside the copy. */
  art?: ReactNode
  className?: string
}

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
}

/**
 * The signature dark "let's keep the gathering going" panel used across the
 * marketing pages (same treatment as the landing page CTA).
 */
export function DarkCta({
  eyebrow = "القعدة مستنياك",
  title,
  description,
  primary,
  secondary,
  art,
  className,
}: DarkCtaProps) {
  return (
    <section className={cn("relative mx-auto px-6 py-16 lg:px-10", className)}>
      <CurveTop tone="text-background" />

      <motion.div
        variants={{
          hidden: { opacity: 0, y: 26 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.7,
              ease: "easeOut",
              staggerChildren: 0.12,
            },
          },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="shadow-brutal relative isolate flex flex-col items-center gap-8 overflow-hidden rounded-[2rem] border border-copper/40 bg-ink px-6 py-14 text-center text-background sm:px-12 lg:flex-row lg:justify-between lg:px-16 lg:text-right dark:border-rose-gold/30 dark:bg-card dark:text-foreground"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 110, repeat: Infinity, ease: "linear" }}
            className="absolute -top-40 -left-24 size-80 rounded-full border border-accent/20"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 130, repeat: Infinity, ease: "linear" }}
            className="absolute -right-28 -bottom-40 size-96 rounded-full border border-rose-gold/20"
          />
          <div className="absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-theme/10 blur-[100px]" />
        </div>

        <div className="max-w-xl">
          <motion.span
            variants={item}
            className="inline-flex rounded-full border border-accent-theme/30 bg-accent-theme/10 px-4 py-1.5 text-xs font-bold text-accent-theme"
          >
            {eyebrow}
          </motion.span>

          <motion.h2
            variants={item}
            className="mt-5 text-3xl leading-tight font-black tracking-tight text-accent-theme sm:text-4xl"
          >
            {title}
          </motion.h2>

          <motion.p
            variants={item}
            className="mt-4 text-base leading-8 text-background/75 dark:text-muted-foreground"
          >
            {description}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start"
          >
            <Button
              variant="marketing"
              asChild
              className="text-accent-theme-foreground rounded-full border border-accent-theme bg-accent-theme px-6 transition-colors hover:bg-accent-theme/90"
            >
              <Link href={primary.href}>
                {primary.label}
                <ArrowLeft className="size-4" />
              </Link>
            </Button>

            {secondary && (
              <Button
                variant="marketing"
                asChild
                className="rounded-full border border-background/25 bg-transparent px-6 text-background transition-colors hover:border-rose-gold hover:bg-background/10 dark:border-border dark:text-foreground dark:hover:bg-secondary"
              >
                <Link href={secondary.href}>{secondary.label}</Link>
              </Button>
            )}
          </motion.div>
        </div>

        {art && (
          <motion.div
            variants={item}
            className="relative hidden shrink-0 lg:block"
            aria-hidden="true"
          >
            {art}
          </motion.div>
        )}
      </motion.div>
    </section>
  )
}
