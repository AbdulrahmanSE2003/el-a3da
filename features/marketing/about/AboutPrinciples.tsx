"use client"

import { motion } from "framer-motion"
import { Compass, Rocket, Users } from "lucide-react"

import { Eyebrow } from "../shared/Eyebrow"
import { Reveal, StaggerGroup, StaggerItem } from "../shared/Reveal"

const principles = [
  {
    number: "01",
    icon: Compass,
    label: "الفكرة",
    text: "تطبيق يخلي القعدة تبدأ في ثواني — ألعاب، تحديات، ومواضيع جاهزة للشلة.",
  },
  {
    number: "02",
    icon: Rocket,
    label: "المبدأ",
    text: "بسيط، سريع، مش محتاج تسجيل. تفتحه وتبدأ على طول، من غير تعقيد.",
  },
  {
    number: "03",
    icon: Users,
    label: "لمين؟",
    text: "لأي شلة عندها قعدة وناقصها بس الـ spark اللي يولّع الحكاية.",
  },
]

export default function AboutPrinciples() {
  return (
    <section className="relative bg-background px-6 pb-20 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-3 border-t border-border/70 pt-14 text-center">
          <Reveal>
            <Eyebrow>مبادئنا</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-3xl leading-tight font-black tracking-tight text-ink sm:text-4xl">
              ٣ حاجات مش بنتنازل عنها.
            </h2>
          </Reveal>
        </div>

        <StaggerGroup className="mt-10 grid gap-5 md:grid-cols-3" stagger={0.12}>
          {principles.map(({ number, icon: Icon, label, text }) => (
            <StaggerItem key={label} className="h-full">
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border/70 bg-card/70 p-7 transition-colors duration-300 hover:border-copper/40 hover:bg-card"
              >
                <span className="watermark-num text-7xl opacity-70 transition-opacity duration-300 group-hover:opacity-100">
                  {number}
                </span>

                <span className="flex size-12 items-center justify-center rounded-2xl bg-accent-theme/20 text-copper transition-transform duration-300 group-hover:-rotate-6">
                  <Icon className="size-6" strokeWidth={1.8} />
                </span>

                <h3 className="mt-5 font-mono text-xs font-black tracking-[0.2em] text-copper">
                  {label}
                </h3>

                <p className="mt-3 text-sm leading-8 text-ink-soft">{text}</p>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
