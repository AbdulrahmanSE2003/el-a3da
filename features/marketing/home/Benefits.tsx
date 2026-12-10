"use client"

import { motion } from "framer-motion"

import challangeIllustration from "@/public/images/illustrations/challange.png"
import freindsIllustration from "@/public/images/illustrations/freinds.png"
import joystickIllustration from "@/public/images/illustrations/joystick.png"

import { CurveTop, DotGrid } from "../shared/Decor"
import { MotionArt } from "../shared/MotionArt"
import { StaggerGroup, StaggerItem } from "../shared/Reveal"

const benefits = [
  {
    image: freindsIllustration,
    alt: "أصحاب بيحتفلوا مع بعض في القعدة",
    title: "الكل يشارك",
    text: "لعبة واحدة وقعدة واحدة. مفيش حد قاعد يتفرج على موبايله لوحده.",
    variant: "bob" as const,
  },
  {
    image: challangeIllustration,
    alt: "تحدي بين أصحاب في القعدة",
    title: "تحديات بتفتح الكلام",
    text: "أسئلة وتحديات بسيطة بتخلي الضحك يبدأ من غير تخطيط.",
    variant: "sway" as const,
  },
  {
    image: joystickIllustration,
    alt: "دراع ألعاب — ألعاب القعدة",
    title: "ألعاب للشلة",
    text: "اختار لعبة، مرّر الموبايل، وابدأ في ثواني.",
    variant: "float" as const,
  },
]

export default function Benefits() {
  return (
    <section className="relative bg-rose-gold px-6 py-20 sm:py-24 lg:px-10">
      <CurveTop />
      <DotGrid className="top-24 left-6 hidden sm:grid" columns={4} rows={3} />

      <div className="mx-auto max-w-6xl">
        <StaggerGroup
          className="mt-12 grid gap-6 md:grid-cols-3"
          stagger={0.12}
        >
          {benefits.map(({ image, alt, title, text, variant }) => (
            <StaggerItem key={title}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border/70 bg-card p-7 transition-shadow duration-300 hover:shadow-[0_28px_60px_-34px_rgba(32,27,21,0.55)]"
              >
                <MotionArt
                  src={image}
                  alt={alt}
                  reveal={false}
                  variant={variant}
                  duration={6.5}
                  sizes="96px"
                  className="relative size-24 transition-transform duration-500 group-hover:scale-110"
                />

                <h3 className="mt-6 text-xl leading-snug font-black text-ink sm:text-2xl">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-8 text-ink-soft sm:text-base">
                  {text}
                </p>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
