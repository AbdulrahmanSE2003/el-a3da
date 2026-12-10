"use client"

import { motion } from "framer-motion"
import { Bell, Megaphone, Sparkles } from "lucide-react"

import { DotGrid, GoldBlob, RingStack, RoseBlob } from "../shared/Decor"
import { Eyebrow } from "../shared/Eyebrow"
import { Mark } from "../shared/Mark"
import { Reveal } from "../shared/Reveal"

export default function ChangelogHero() {
  return (
    <section className="relative overflow-hidden px-6 pt-28 pb-12 lg:px-10 lg:pt-32">
      <GoldBlob className="-top-16 -left-20 size-80 sm:size-96" />
      <RoseBlob className="top-10 -right-24 size-72" />
      <DotGrid className="right-6 bottom-6" columns={4} rows={3} />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="relative z-10 text-center lg:text-right">
          <Eyebrow>سجل التحديثات</Eyebrow>

          <h1 className="mt-6 text-4xl leading-[1.15] font-black tracking-tight text-ink sm:text-5xl lg:text-6xl">
            كل جديد في
            <br className="hidden sm:block" />{" "}
            <Mark className="text-ink-glow">قعدة</Mark>.. في مكان واحد
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-9 text-ink-soft sm:text-lg lg:mx-0">
            بنطوّر القعدة كل يوم، وبنكتب كل خطوة هنا. ألعاب، مؤثرات، ثيمات،
            وتفاصيل صغيرة بتفرق.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-2.5 lg:justify-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card px-3.5 py-1.5 text-xs font-bold text-ink-soft">
              <Sparkles className="size-3.5 text-copper" strokeWidth={2} />
              10 تحديثات
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card px-3.5 py-1.5 text-xs font-bold text-ink-soft">
              <Bell className="size-3.5 text-copper" strokeWidth={2} />
              آخر إصدار 2.3.0
            </span>
          </div>
        </Reveal>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent-theme/35 via-rose-gold/40 to-transparent blur-2xl" />
          <RingStack className="opacity-70" />

          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, -3, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex size-44 items-center justify-center rounded-[2.5rem] border border-copper/30 bg-card/90 shadow-[0_30px_60px_-30px_rgba(32,27,21,0.55)] backdrop-blur sm:size-52"
          >
            <Megaphone
              className="size-24 text-copper sm:size-28"
              strokeWidth={1.4}
            />
          </motion.div>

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
            v2.3.0
          </motion.span>
        </motion.div>
      </div>
    </section>
  )
}
