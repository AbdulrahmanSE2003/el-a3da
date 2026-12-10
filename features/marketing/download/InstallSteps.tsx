"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"

import { StaggerGroup, StaggerItem } from "../shared/Reveal"

export type InstallStep = {
  icon: LucideIcon
  text: string
}

type InstallStepsProps = {
  platform: string
  browser: string
  steps: InstallStep[]
  icon: LucideIcon
}

export default function InstallSteps({
  platform,
  browser,
  steps,
  icon: PlatformIcon,
}: InstallStepsProps) {
  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-border/70 bg-card p-6 shadow-[0_20px_50px_-40px_rgba(32,27,21,0.7)] sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-accent-theme/20 text-copper">
            <PlatformIcon className="size-5" strokeWidth={2} />
          </span>
          <div>
            <p className="text-sm font-black text-ink sm:text-base">
              {platform}
            </p>
            <p className="font-mono text-[10px] font-bold tracking-widest text-ink-soft uppercase">
              {browser}
            </p>
          </div>
        </div>

        <span className="rounded-full border border-copper/30 bg-copper/10 px-2.5 py-1 font-mono text-[10px] font-black text-copper">
          {steps.length} خطوات
        </span>
      </div>

      <StaggerGroup className="mt-6 flex flex-col gap-2.5" stagger={0.09}>
        {steps.map((step, index) => {
          const Icon = step.icon

          return (
            <StaggerItem key={step.text} y={12}>
              <motion.div
                whileHover={{ x: -3 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-3.5 rounded-2xl border border-border/60 bg-background/60 px-3.5 py-3"
              >
                <span className="dark:text-accent-theme-foreground flex size-7 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-[11px] font-black text-background dark:bg-accent-theme">
                  {index + 1}
                </span>

                <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-card text-copper">
                  <Icon className="size-4" strokeWidth={1.9} />
                </span>

                <p className="text-xs leading-6 font-bold text-ink-soft sm:text-sm">
                  {step.text}
                </p>
              </motion.div>
            </StaggerItem>
          )
        })}
      </StaggerGroup>
    </div>
  )
}
