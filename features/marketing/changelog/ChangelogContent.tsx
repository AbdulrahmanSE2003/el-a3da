"use client"

import { AnimatePresence, motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { useState } from "react"

import { updates } from "@/lib/constants"

import ChangelogEntry from "./ChangelogEntry"

const INITIAL_VISIBLE_COUNT = 4
const LOAD_MORE_STEP = 4

export default function ChangelogContent() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT)

  const visibleUpdates = updates.slice(0, visibleCount)
  const remaining = updates.length - visibleCount
  const hasMore = remaining > 0

  return (
    <section className="px-6 pb-10 lg:px-10">
      <div className="mx-auto max-w-3xl">
        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute inset-y-2 right-[6px] w-0.5 rounded-full bg-gradient-to-b from-copper/50 via-copper/25 to-transparent"
          />

          <ol className="space-y-5">
            <AnimatePresence initial={false}>
              {visibleUpdates.map((update, index) => (
                <ChangelogEntry
                  key={update.version}
                  update={update}
                  index={index}
                />
              ))}
            </AnimatePresence>
          </ol>
        </div>

        {hasMore && (
          <div className="mt-8 flex justify-center pr-9 sm:pr-12">
            <motion.button
              type="button"
              onClick={() =>
                setVisibleCount((current) =>
                  Math.min(current + LOAD_MORE_STEP, updates.length)
                )
              }
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-paper px-6 py-3 text-sm font-bold text-ink shadow-[0_14px_30px_-24px_rgba(32,27,21,0.8)] transition-colors hover:border-copper/50 hover:bg-copper/10"
            >
              <span>عرض المزيد من التحديثات</span>
              <span className="font-mono text-xs text-ink-soft group-hover:text-copper">
                ({remaining})
              </span>
              <ChevronDown className="size-4 text-copper transition-transform duration-300 group-hover:translate-y-0.5" />
            </motion.button>
          </div>
        )}

        <p className="mt-8 pr-9 text-center font-mono text-[11px] tracking-widest text-ink-soft/80 sm:pr-12">
          {updates.length} تحديثات موثّقة · كل قعدة وليها حكاية
        </p>
      </div>
    </section>
  )
}
