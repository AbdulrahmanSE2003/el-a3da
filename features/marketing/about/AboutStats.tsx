"use client"

import { motion } from "framer-motion"

import challangeIllustration from "@/public/images/illustrations/challange.png"
import trophyIllustration from "@/public/images/illustrations/trophy.png"

import { MotionArt } from "../shared/MotionArt"
import { StaggerGroup, StaggerItem } from "../shared/Reveal"

const stats = [
  { value: "4", label: "ألعاب جاهزة" },
  { value: "500+", label: "مواضيع وقعدات" },
  { value: "3000+", label: "تحدي وأسئلة" },
  { value: "5", label: "ثيمات مختلفة" },
]

export default function AboutStats() {
  return (
    <section className="min-h-112 px-6 pb-4 lg:px-10">
      <div className="relative mx-auto max-w-6xl">
        <MotionArt
          src={challangeIllustration}
          alt=""
          variant="tilt"
          duration={7}
          sizes="112px"
          className="pointer-events-none absolute -top-14 right-4 hidden size-36 lg:block"
        />
        <MotionArt
          src={trophyIllustration}
          alt=""
          variant="float"
          duration={6}
          delay={0.4}
          sizes="112px"
          className="pointer-events-none absolute -bottom-12 left-4 hidden size-36 lg:block"
        />

        <StaggerGroup className="sm: grid min-h-88 grid-cols-2 gap-4 rounded-[2rem] border border-border/70 bg-card/80 p-6 sm:grid-cols-4 sm:p-8 sm:py-16">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="flex h-full flex-col items-center justify-center gap-1 rounded-2xl bg-background/60 px-4 py-5 text-center"
              >
                <span className="text-3xl font-black tracking-tight text-ink-glow sm:text-4xl">
                  {stat.value}
                </span>
                <span className="text-[11px] font-bold tracking-wide text-ink-soft sm:text-xs">
                  {stat.label}
                </span>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
