"use client"

import { motion } from "framer-motion"
import { ArrowLeft, Bell, Sparkles } from "lucide-react"
import Link from "next/link"

import { updates } from "@/lib/constants"
import { CTA_LABELS, MARKETING_LINKS } from "@/lib/marketing/config"
import socialIllustration from "@/public/images/illustrations/social.png"

import { Button } from "@/components/ui/button"

import { DotGrid, GoldBlob } from "../shared/Decor"
import { Eyebrow } from "../shared/Eyebrow"
import { Mark } from "../shared/Mark"
import { MotionArt } from "../shared/MotionArt"
import { Reveal } from "../shared/Reveal"

export default function ChangelogHero() {
  const latest = updates[0]

  return (
    <section className="relative overflow-hidden px-6 pt-28 pb-12 lg:px-10 lg:pt-32">
      <GoldBlob className="-top-16 -left-20 size-80 sm:size-96" />
      <DotGrid className="right-6 bottom-6" columns={4} rows={3} />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="relative z-10 text-center lg:text-right">
          <Eyebrow>سجل التحديثات</Eyebrow>

          <h1 className="mt-6 text-4xl leading-[1.15] font-black tracking-tight text-ink sm:text-5xl lg:text-6xl">
            كل جديد في
            <br className="hidden sm:block" /> <Mark>القعدة</Mark>.. في مكان
            واحد
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-9 text-ink-soft sm:text-lg lg:mx-0">
            بنطوّر القعدة باستمرار، وبنكتب كل خطوة هنا. ألعاب، مؤثرات، ثيمات،
            وتفاصيل صغيرة بتفرق.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-2.5 lg:justify-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card px-3.5 py-1.5 text-xs font-bold text-ink-soft">
              <Sparkles className="size-3.5 text-copper" strokeWidth={2} />
              {updates.length} تحديثات
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card px-3.5 py-1.5 text-xs font-bold text-ink-soft">
              <Bell className="size-3.5 text-copper" strokeWidth={2} />
              آخر إصدار {latest.version}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Button
              asChild
              variant="marketing"
              className="rounded-full px-6 py-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <Link href={MARKETING_LINKS.play}>
                {CTA_LABELS.play}
                <ArrowLeft className="size-4 stroke-accent-theme" />
              </Link>
            </Button>

            <Button variant="marketingOutline" asChild>
              <Link
                href={MARKETING_LINKS.download}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-bold transition-all duration-300 hover:border-copper hover:bg-copper/10"
              >
                {CTA_LABELS.download}
              </Link>
            </Button>
          </div>
        </Reveal>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto aspect-square w-full max-w-sm"
        >
          <MotionArt
            src={socialIllustration}
            alt="شخصية القعدة بتحتفل بتحديث جديد"
            priority
            reveal={false}
            variant="float"
            duration={7}
            sizes="(max-width: 1024px) 80vw, 38vw"
            className="size-full"
          />

          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-6 right-2 rotate-6 rounded-2xl border border-border/70 bg-card px-3 py-2 text-[11px] font-black text-ink shadow-lg"
          >
            جديد! 🎉
          </motion.span>

          <motion.span
            animate={{ y: [0, -9, 0] }}
            transition={{
              duration: 6.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.4,
            }}
            className="absolute bottom-8 left-0 -rotate-6 rounded-2xl border border-border/70 bg-card px-3 py-2 font-mono text-[11px] font-black text-copper shadow-lg"
          >
            v{latest.version}
          </motion.span>
        </motion.div>
      </div>
    </section>
  )
}
