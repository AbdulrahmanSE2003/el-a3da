"use client"

import { motion } from "framer-motion"

import { StaggerGroup, StaggerItem } from "../shared/Reveal"

const stats = [
  { value: "4", label: "ألعاب جاهزة" },
  { value: "500+", label: "مواضيع وقعدات" },
  { value: "3000+", label: "تحدي وأسئلة" },
  { value: "0", label: "تسجيل مطلوب" },
]

export default function AboutStats() {
  return (
    <section className="px-6 pb-4 lg:px-10">
      <StaggerGroup className="mx-auto grid max-w-6xl grid-cols-2 gap-4 rounded-[2rem] border border-border/70 bg-card/80 p-6 sm:grid-cols-4 sm:p-8">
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
    </section>
  )
}
