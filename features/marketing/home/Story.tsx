"use client"

import { ArrowUpLeft } from "lucide-react"
import Link from "next/link"

import storyIllustration from "@/public/images/story.png"
import { MARKETING_LINKS } from "@/lib/marketing/config"

import { CurveTop, DotGrid } from "../shared/Decor"
import { Eyebrow } from "../shared/Eyebrow"
import { MotionArt } from "../shared/MotionArt"
import { Reveal } from "../shared/Reveal"

export default function Story() {
  return (
    <section className="relative bg-rose-gold px-6 py-24 sm:py-32">
      <CurveTop />
      <DotGrid className="top-24 left-6 hidden sm:grid" columns={4} rows={3} />

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative z-10 text-foreground dark:text-background">
          <Eyebrow>كل قعدة وليها حكاية</Eyebrow>

          <h2 className="mt-5 text-4xl leading-tight font-black tracking-tight sm:text-5xl">
            مش مجرد ألعاب...
          </h2>

          <p className="mt-6 max-w-lg text-base leading-9 sm:text-lg">
            كلنا بنحب اللمة والضحك والتحديات اللي بتفضل نفتكرها. بس كتير بنقعد
            مع بعض، وكل واحد يمسك موبايله لوحده.
          </p>

          <p className="mt-4 max-w-lg text-base leading-9 sm:text-lg">
            من هنا بدأت القعدة: تجربة واحدة على الموبايل، الكل بيشارك فيها —
            ألعاب، تحديات، ومواضيع بتفتح الكلام. مش عشان نقعد على الموبايل أكتر،
            عشان نخلي القعدة تبدأ بجد.
          </p>

          <Link
            href={MARKETING_LINKS.about}
            className="mt-8 inline-flex items-center gap-2 font-bold text-accent-theme transition-colors hover:text-copper"
          >
            اعرف حكايتنا
            <ArrowUpLeft className="size-4" />
          </Link>
        </Reveal>

        <Reveal delay={0.12} className="relative">
          <div className="relative aspect-square">
            <MotionArt
              src={storyIllustration}
              alt="شخصية القعدة وسط ألعاب وتحديات"
              reveal={false}
              variant="float"
              duration={7}
              sizes="(max-width: 1024px) 90vw, 44vw"
              className="size-full"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
