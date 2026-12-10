"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"

import storyIllustration from "@/public/images/story.png"

import { CurveTop, DotGrid } from "../shared/Decor"
import { Eyebrow } from "../shared/Eyebrow"
import { MotionArt } from "../shared/MotionArt"
import { Reveal } from "../shared/Reveal"

const milestones = [
  { year: "10 سبتمبر 2026", text: "أول إصدار — مواضيع وتحديات للقعدة." },
  {
    year: "سبتمبر — أكتوبر 2026",
    text: "ألعاب القعدة، القنبلة، والثيمات الجديدة.",
  },
  { year: "نوفمبر 2026", text: "أبو عمر وصل، والقعدة بقت أجمل." },
]

export default function AboutStory() {
  return (
    <section className="relative bg-rose-gold/80 px-6 py-20 sm:py-24 lg:px-10 dark:bg-card">
      <CurveTop tone="text-rose-gold/80 dark:text-card" />
      <DotGrid className="top-24 left-6 hidden sm:grid" columns={4} rows={3} />

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative z-10">
          <Eyebrow>قصتنا</Eyebrow>

          <h2 className="mt-5 text-4xl leading-tight font-black tracking-tight text-ink sm:text-5xl">
            حكاية بدأت
            <br />
            من <span className="text-ink-glow">قعدة</span> بسيطة.
          </h2>

          <p className="mt-6 max-w-lg text-base leading-9 text-ink-soft sm:text-lg">
            كلها بدأت بفكرة بسيطة: إزاي نعمل حاجة تجمع الناس وتخلّي القعدة أحلى؟
            ومن هنا، بدأت رحلتنا في عالم قعدة: ألعاب، تحديات، وحكايات ما تخلصش.
          </p>

          <ol className="mt-8 space-y-4 border-r-2 border-dashed border-copper/35 pr-5">
            {milestones.map((milestone, index) => (
              <motion.li
                key={milestone.text}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 0.5,
                  delay: 0.1 * index,
                  ease: "easeOut",
                }}
                className="relative flex flex-col items-start gap-1"
              >
                <span className="absolute top-2 -right-6.75 size-3 rounded-full border-2 border-copper bg-rose-gold dark:bg-card" />
                <span className="text-[11px] font-black tracking-widest text-copper">
                  {milestone.year}
                </span>
                <span className="text-sm leading-7 font-bold text-ink-soft">
                  {milestone.text}
                </span>
              </motion.li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.12} className="relative">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-10 rounded-[2.25rem] bg-copper/15 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-copper/25 bg-gradient-to-br from-card via-card to-accent-theme/20 p-4 shadow-[0_30px_60px_-40px_rgba(32,27,21,0.7)]">
              <div className="relative aspect-square overflow-hidden rounded-[1.4rem] bg-paper-warm/70">
                <MotionArt
                  src={storyIllustration}
                  alt="رحلة القعدة — ألعاب وتحديات وحكايات"
                  reveal={false}
                  variant="float"
                  duration={6.5}
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="size-full"
                  imageClassName="p-2"
                />
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-6 -left-4 flex max-w-56 items-start gap-3 rounded-2xl border border-border/70 bg-card px-4 py-3 shadow-[0_18px_40px_-25px_rgba(32,27,21,0.65)]"
            >
              <Quote className="mt-0.5 size-4 shrink-0 -scale-x-100 text-copper" />
              <p className="text-[11px] leading-5 font-bold text-ink-soft">
                أحلى اللحظات مش محتاجة تخطيط… محتاجة قعدة حلوة وبس.
              </p>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
