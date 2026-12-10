"use client"

import { motion } from "framer-motion"
import { ArrowLeft, Gamepad2, MessageCircle, Zap } from "lucide-react"
import Link from "next/link"

import heroIllustration from "@/public/images/hero-illustration.png"
import { Button } from "@/components/ui/button"
import { CTA_LABELS, MARKETING_LINKS } from "@/lib/marketing/config"

import { DotGrid, GoldBlob } from "../shared/Decor"
import { Eyebrow } from "../shared/Eyebrow"
import { Mark } from "../shared/Mark"
import { MotionArt } from "../shared/MotionArt"
import { StaggerGroup, StaggerItem } from "../shared/Reveal"

const chips = [
  { icon: Gamepad2, label: "ألعاب" },
  { icon: Zap, label: "تحديات" },
  { icon: MessageCircle, label: "مواضيع" },
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-28 pb-14 lg:px-10 lg:pt-32">
      <GoldBlob className="-top-12 -left-16 size-80 sm:size-96" />
      <DotGrid className="top-32 left-4 sm:left-10" columns={4} rows={4} />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <StaggerGroup className="relative z-10 text-center lg:text-right">
          <StaggerItem>
            <Eyebrow>كل قعدة وليها حكاية</Eyebrow>
          </StaggerItem>

          <StaggerItem>
            <h1 className="mt-6 text-4xl leading-[1.15] font-black tracking-tight text-ink sm:text-5xl lg:text-6xl">
              القعدة
              <br className="hidden sm:block" /> <Mark>بتبدأ هنا.</Mark>
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mx-auto mt-6 max-w-xl text-base leading-9 text-ink-soft sm:text-lg lg:mx-0">
              بدل ما كل واحد يمسك موبايله لوحده… خلّوا الموبايلات تجمعكم. ألعاب،
              تحديات، ومواضيع للشلة.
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
          </StaggerItem>
        </StaggerGroup>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto aspect-square w-full max-w-sm"
        >
          <MotionArt
            src={heroIllustration}
            alt="القعدة - ألعاب وتحديات الأصدقاء"
            priority
            reveal={false}
            variant="float"
            duration={7}
            sizes="(max-width: 1024px) 90vw, 38vw"
            className="size-full"
          />
        </motion.div>
      </div>
    </section>
  )
}
