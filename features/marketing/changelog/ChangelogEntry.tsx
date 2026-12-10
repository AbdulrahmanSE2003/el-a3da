"use client"

import { motion } from "framer-motion"

import { labelColor } from "@/lib/constants"
import { getArabicLabel } from "@/lib/utils"

import { ArtSlot } from "../shared/ArtSlot"
import { changelogArt } from "./art"

export type ChangelogUpdate = {
  version: string
  date: string
  label: keyof typeof labelColor
  title: string
  description: string
}

type ChangelogEntryProps = {
  update: ChangelogUpdate
  index?: number
}

export default function ChangelogEntry({
  update,
  index = 0,
}: ChangelogEntryProps) {
  const art = changelogArt[update.version]

  return (
    <motion.li
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, delay: Math.min(index, 6) * 0.05, ease: "easeOut" }}
      className="relative pr-9 sm:pr-12"
    >
      {/* Timeline node */}
      <span
        aria-hidden="true"
        className="absolute top-9 right-0 size-3.5 rounded-full border-2 border-copper bg-background shadow-[0_0_0_4px_rgba(217,149,24,0.16)]"
      />

      <article className="group relative overflow-hidden rounded-[1.75rem] border border-border/70 bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-copper/40 hover:shadow-[0_26px_55px_-38px_rgba(32,27,21,0.7)] sm:p-5">
        <div className="grid items-center gap-5 sm:grid-cols-[minmax(0,1fr)_9.5rem]">
          <div className="min-w-0 px-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-copper/12 px-2 py-0.5 font-mono text-[11px] font-black text-copper">
                v{update.version}
              </span>

              <span className="font-mono text-[11px] font-medium text-ink-soft">
                {update.date}
              </span>

              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${labelColor[update.label]}`}
              >
                {getArabicLabel(update.label)}
              </span>
            </div>

            <h2 className="mt-3 text-lg leading-snug font-black tracking-tight text-ink transition-colors group-hover:text-copper sm:text-xl">
              {update.title}
            </h2>

            <p className="mt-2 text-sm leading-7 text-ink-soft">
              {update.description}
            </p>
          </div>

          {art && (
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.4rem] bg-gradient-to-br from-rose-gold/60 via-paper-warm to-accent-theme/20 dark:from-card dark:via-paper-warm dark:to-accent-theme/10 sm:aspect-square">
              <ArtSlot
                slot={art.slot}
                alt={art.alt}
                src={art.src}
                unoptimized={art.unoptimized}
                className="size-full rounded-[1.4rem]"
                imageClassName="p-2 transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, 150px"
              />
            </div>
          )}
        </div>
      </article>
    </motion.li>
  )
}
