"use client"

import { motion } from "framer-motion"
import { CalendarClock, Scale } from "lucide-react"

import { Eyebrow } from "../shared/Eyebrow"
import { GoldBlob, RoseBlob } from "../shared/Decor"
import { Reveal, StaggerGroup, StaggerItem } from "../shared/Reveal"

export type LegalSection = {
  id: string
  title: string
  paragraphs?: string[]
  bullets?: string[]
}

type LegalPageProps = {
  eyebrow: string
  title: string
  intro: string
  updated: string
  sections: LegalSection[]
}

export function LegalPage({
  eyebrow,
  title,
  intro,
  updated,
  sections,
}: LegalPageProps) {
  return (
    <div className="relative">
      <section className="relative overflow-hidden px-6 pt-28 pb-10 lg:px-10 lg:pt-32">
        <GoldBlob className="-top-10 -left-20 size-72" />
        <RoseBlob className="top-20 -right-24 size-72" />

        <div className="relative mx-auto max-w-4xl text-center">
          <Eyebrow>{eyebrow}</Eyebrow>

          <h1 className="mt-6 text-4xl leading-tight font-black tracking-tight text-ink sm:text-5xl">
            {title}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-ink-soft sm:text-base">
            {intro}
          </p>

          <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-border/80 bg-card px-4 py-1.5 text-xs font-bold text-ink-soft">
            <CalendarClock className="size-3.5 text-copper" />
            آخر تحديث: {updated}
          </span>
        </div>
      </section>

      <section className="px-6 pb-20 lg:px-10">
        <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-[200px_minmax(0,1fr)]">
          <Reveal className="hidden lg:sticky lg:top-20 lg:block">
            <nav className="rounded-[1.5rem] border border-border/70 bg-card p-4">
              <p className="flex items-center gap-2 border-b border-border/70 pb-3 text-[10px] font-black tracking-widest text-copper uppercase">
                <Scale className="size-3.5" />
                المحتويات
              </p>
              <ul className="mt-3 space-y-1.5">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex items-start gap-2 rounded-lg px-2 py-1.5 text-sm leading-6 font-bold text-ink-soft transition-colors hover:bg-copper/10 hover:text-ink"
                    >
                      <span className="text-[10px] text-copper">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>

          <StaggerGroup className="space-y-4" stagger={0.06}>
            {sections.map((section, index) => (
              <StaggerItem key={section.id} y={18}>
                <motion.article
                  id={section.id}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.25 }}
                  className="scroll-mt-24 rounded-[1.5rem] border border-border/70 bg-card p-6 sm:p-7"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-black text-copper">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-lg font-black tracking-tight text-ink sm:text-xl">
                      {section.title}
                    </h2>
                  </div>

                  {section.paragraphs?.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="mt-3 text-sm leading-8 text-ink-soft"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="mt-3 space-y-2">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-8 text-ink-soft"
                        >
                          <span className="mt-3 size-1.5 shrink-0 rounded-full bg-copper" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </div>
  )
}
