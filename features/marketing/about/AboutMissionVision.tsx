"use client"

import { motion } from "framer-motion"

import crownIllustration from "@/public/images/illustrations/crown.png"
import targetIllustration from "@/public/images/illustrations/target.png"

import { Eyebrow } from "../shared/Eyebrow"
import { RingStack } from "../shared/Decor"
import { MotionArt } from "../shared/MotionArt"
import { Reveal, StaggerGroup, StaggerItem } from "../shared/Reveal"

const pillars = [
  {
    image: targetIllustration,
    alt: "هدف القعدة — نضيف لمسة متعة لكل قعدة",
    label: "مهمتنا",
    title: "نضيف لمسة متعة لكل قعدة",
    text: "نخلّي الموبايل هو الحاجة اللي بتجمع الشلة، مش اللي بتفرّقهم. تجربة واحدة، الكل بيشارك فيها، والضحك بيبدأ أسرع.",
    accent: "from-accent-theme/25 to-rose-gold/40",
  },
  {
    image: crownIllustration,
    alt: "تاج القعدة — المنصة الأولى للترفيه الاجتماعي",
    label: "رؤيتنا",
    title: "المنصة الأولى للترفيه الاجتماعي",
    text: "نطمح إن القعدة تكون أول اسم بيتخطر في بال أي شلة عربية لما تقعد مع بعض — مكان يجمعهم على فكرة، لعبة، وضحكة.",
    accent: "from-rose-gold/50 to-accent-theme/20",
  },
]

export default function AboutMissionVision() {
  return (
    <section className="relative bg-background px-6 py-20 sm:py-24 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>إحنا مين؟</Eyebrow>
          <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight text-ink sm:text-4xl">
            حاجة بنعملها بحب، وهدف واضح.
          </h2>
        </Reveal>

        <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-2">
          {pillars.map(({ image, alt, label, title, text, accent }) => (
            <StaggerItem key={label}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border/70 bg-card p-7 shadow-[0_20px_50px_-38px_rgba(32,27,21,0.65)] transition-shadow duration-300 hover:shadow-[0_28px_60px_-34px_rgba(32,27,21,0.55)] sm:p-9"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full border border-copper/30 bg-copper/10 px-3 py-1 text-[10px] font-black tracking-[0.18em] text-copper">
                    {label}
                  </span>

                  <div
                    className={`relative flex size-28 shrink-0 items-center justify-center rounded-[1.5rem] bg-gradient-to-br ${accent}`}
                  >
                    <RingStack className="opacity-70" />
                    <MotionArt
                      src={image}
                      alt={alt}
                      reveal={false}
                      variant="sway"
                      duration={6.5}
                      sizes="96px"
                      className="relative size-24 transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>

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
