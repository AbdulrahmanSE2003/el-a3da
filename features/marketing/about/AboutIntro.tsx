"use client"

import { motion } from "framer-motion"
import {
  ArrowLeft,
  Gamepad2,
  MessageCircle,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import aboutIllustration from "@/public/images/illustrations/about.png"
import { Button } from "@/components/ui/button"

import { DotGrid, GoldBlob, RoseBlob } from "../shared/Decor"
import { Eyebrow } from "../shared/Eyebrow"
import { Mark } from "../shared/Mark"
import { StaggerGroup, StaggerItem } from "../shared/Reveal"

const chips = [
  { icon: Gamepad2, label: "ألعاب" },
  { icon: Zap, label: "تحديات" },
  { icon: MessageCircle, label: "مواضيع" },
]

export default function AboutIntro() {
  return (
    <section className="relative overflow-hidden px-6 pt-28 pb-10 lg:px-10 lg:pt-32">
      <GoldBlob className="-top-10 -left-24 size-80 sm:size-96" />
      <RoseBlob className="top-24 -right-24 size-72" />
      <DotGrid className="top-32 left-4 sm:left-10" columns={4} rows={4} />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <StaggerGroup className="relative z-10 text-center lg:text-right">
          <StaggerItem>
            <Eyebrow>عن القعدة</Eyebrow>
          </StaggerItem>

          <StaggerItem>
            <h1 className="mt-6 text-4xl leading-snug font-black tracking-tight text-ink sm:text-5xl lg:text-6xl">
              أكثر من
              <br className="hidden sm:block" />{" "}
              <Mark className="text-ink-glow">منصة ألعاب</Mark>!
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mx-auto mt-6 max-w-xl text-base leading-9 text-ink-soft sm:text-lg lg:mx-0">
              القعدة هي مساحة تجمعنا.. نلعب فيها.. نضحك.
              <br className="hidden sm:block" /> ونصنع ذكريات جديدة مع أصحابنا.
            </p>
          </StaggerItem>

          <StaggerItem>
            <ul className="mt-7 flex flex-wrap justify-center gap-2.5 lg:justify-start">
              {chips.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card px-3.5 py-1.5 text-xs font-bold text-ink-soft"
                >
                  <Icon className="size-3.5 text-copper" strokeWidth={2} />
                  {label}
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Button
                asChild
                variant="marketing"
                className="rounded-full px-6 py-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <Link href="/platform">
                  ابدأ القعدة
                  <ArrowLeft className="size-4 stroke-accent-theme" />
                </Link>
              </Button>

              <Button variant="marketingOutline" asChild>
                <Link
                  href="/download"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-bold transition-all duration-300 hover:border-copper hover:bg-copper/10"
                >
                  حمّل التطبيق
                </Link>
              </Button>
            </div>
          </StaggerItem>
        </StaggerGroup>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="relative aspect-[5/4]">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative size-full"
            >
              <Image
                src={aboutIllustration}
                alt="شخصية القعدة وسط شريط ذهبي وألعاب"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-contain"
              />
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0], rotate: [0, 4, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-2 right-0 flex items-center gap-2 rounded-2xl border border-copper/30 bg-card/95 px-3.5 py-2.5 shadow-[0_16px_30px_-20px_rgba(32,27,21,0.6)] backdrop-blur"
            >
              <span className="flex size-8 items-center justify-center rounded-xl bg-accent-theme/20 text-copper">
                <Trophy className="size-4" strokeWidth={2} />
              </span>
              <span className="text-[11px] leading-tight font-black text-ink">
                كل قعدة
                <br />
                وليها حكاية
              </span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 9, 0] }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.6,
              }}
              className="absolute bottom-6 left-0 flex items-center gap-2 rounded-2xl border border-border/70 bg-card/95 px-3.5 py-2.5 shadow-[0_16px_30px_-20px_rgba(32,27,21,0.6)] backdrop-blur"
            >
              <Sparkles className="size-4 text-copper" strokeWidth={2} />
              <span className="text-[11px] font-black text-ink">من 2026</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
