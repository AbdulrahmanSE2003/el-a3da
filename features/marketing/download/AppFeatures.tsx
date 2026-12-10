"use client"

import { motion } from "framer-motion"
import {
  Gamepad2,
  MessageSquare,
  Palette,
  RefreshCw,
  WifiOff,
} from "lucide-react"

import { Eyebrow } from "../shared/Eyebrow"
import { Reveal, StaggerGroup, StaggerItem } from "../shared/Reveal"

const features = [
  { icon: Gamepad2, label: "كل الألعاب", note: "في مكان واحد" },
  { icon: WifiOff, label: "أوفلاين", note: "للألعاب المدعومة" },
  { icon: Palette, label: "ثيمات ومزاج", note: "٥ أشكال" },
  { icon: RefreshCw, label: "محتوى بيتحدّث", note: "لما النت يرجع" },
  { icon: MessageSquare, label: "ملاحظاتك", note: "بتوصلنا" },
]

export default function AppFeatures() {
  return (
    <section className="relative bg-background px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <Eyebrow>مميزات التطبيق</Eyebrow>
          <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight text-ink sm:text-4xl">
            كل اللي تحتاجه لقعدة كاملة.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-8 text-ink-soft sm:text-base">
            من أول ما تفتح التطبيق لحد آخر ضحكة… كل حاجة معمولة عشان القعدة تبقى
            أحلى. الألعاب المدعومة بتشتغل من غير إنترنت، والمحتوى بيتحدّث أول ما
            النت يرجع.
          </p>
        </Reveal>

        <StaggerGroup
          className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5"
          stagger={0.08}
        >
          {features.map(({ icon: Icon, label, note }) => (
            <StaggerItem key={label} className="h-full max-sm:last:col-span-2">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className="group flex h-full flex-col items-center gap-2 rounded-2xl border border-border/70 bg-paper px-4 py-6 text-center transition-colors duration-300 hover:border-copper/40"
              >
                <span className="flex size-12 items-center justify-center rounded-2xl bg-accent-theme/15 text-copper transition-transform duration-300 group-hover:-rotate-6">
                  <Icon className="size-6" strokeWidth={1.8} />
                </span>
                <span className="mt-1 text-xs font-black text-ink sm:text-sm">
                  {label}
                </span>
                <span className="text-[11px] text-ink-soft">{note}</span>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
