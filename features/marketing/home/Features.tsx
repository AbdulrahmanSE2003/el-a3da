"use client"

import { motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

import amir from "@/public/images/amir.png"
import bomb from "@/public/images/bomb.png"
import casino from "@/public/images/casino.png"
import ekni3ni from "@/public/images/ekni3ni.png"
import { MARKETING_LINKS } from "@/lib/marketing/config"

import { MotionArt } from "../shared/MotionArt"
import { Reveal, StaggerGroup, StaggerItem } from "../shared/Reveal"
import { CurveTop, DotGrid } from "../shared/Decor"

const feats = [
  { image: casino, heading: "كافيه الألعاب", subHeading: "تحدي أصحابك!" },
  { image: bomb, heading: "القنبلة", subHeading: "جاوب بسرعة!" },
  { image: amir, heading: "أمير الظلام", subHeading: "مين فيكم القاتل؟" },
  { image: ekni3ni, heading: "إقنعني", subHeading: "رأيك ولا رأيهم؟" },
]

export default function Features() {
  return (
    <section className="relative px-6 py-20 sm:py-24 lg:px-10">
      <CurveTop tone="text-background" />
      <DotGrid className="top-24 left-6 hidden sm:grid" columns={4} rows={3} />

      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight text-ink sm:text-4xl">
            ألعاب القعدة.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-8 text-ink-soft sm:text-base">
            اختار لعبة، مرّر الموبايل، وخلّي الشلة تلعب.
          </p>
        </Reveal>

        <StaggerGroup
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.12}
        >
          {feats.map((feat) => (
            <StaggerItem key={feat.heading} className="h-full">
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border/70 bg-card p-7 transition-shadow duration-300 hover:shadow-[0_28px_60px_-34px_rgba(32,27,21,0.55)]"
              >
                <Link href={MARKETING_LINKS.games} className="block h-full">
                  <MotionArt
                    src={feat.image}
                    alt={feat.heading}
                    reveal={false}
                    variant="float"
                    duration={6}
                    imageClassName="rounded-md"
                    sizes="96px"
                    className="relative size-24 transition-transform duration-500 group-hover:scale-110"
                  />

                  <h3 className="mt-6 text-xl leading-snug font-black text-ink sm:text-2xl">
                    {feat.heading}
                  </h3>

                  <p className="mt-3 text-sm leading-8 text-ink-soft">
                    {feat.subHeading}
                  </p>
                </Link>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-10 text-center">
          <Link
            href={MARKETING_LINKS.games}
            className="inline-flex items-center gap-2 font-bold text-accent-theme transition-colors hover:text-copper"
          >
            شوف كل الألعاب
            <ArrowLeft className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
