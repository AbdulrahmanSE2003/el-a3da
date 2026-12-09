"use client"

import { motion } from "framer-motion"
import Image from "next/image"

import amir from "@/public/images/amir.png"
import ekni3ni from "@/public/images/ekni3ni.png"
import bomb from "@/public/images/bomb.png"
import casino from "@/public/images/casino.png"

const feats = [
  { image: casino, heading: "كافيه الألعاب", subHeading: "تحدي أصحابك!" },
  { image: bomb, heading: "القنبلة", subHeading: "جاوب بسرعة!" },
  { image: amir, heading: "أمير الظلام", subHeading: "مين فيكم القاتل؟" },
  { image: ekni3ni, heading: "إقنعني", subHeading: "رأيك ولا رأيهم؟" },
]

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
}

const card = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
}

const Features = () => {
  return (
    <section className="relative bg-background text-paper">
      {/* Organic section transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-7 z-10 overflow-hidden text-background sm:-top-14"
      >
        <svg
          viewBox="0 0 1440 120"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block h-10 w-full rotate-180 sm:h-16 lg:h-20"
        >
          <path
            fill="currentColor"
            d="M0 0 H1440 V48 C1320 55 1240 78 1100 76 C930 74 850 36 680 42 C500 48 410 92 240 88 C140 86 65 65 0 72 Z"
          />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-20 text-foreground lg:px-10 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <h2 className="text-4xl leading-relaxed font-black text-ink-glow sm:text-5xl">
            اكتشف عالم القعدة.
          </h2>

          <p className="mt-3 text-lg font-medium text-foreground/75 sm:text-2xl">
            ألعاب ذكية... تحديات ممتعة... وتجربة فريدة
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mx-auto mt-14 grid max-w-6xl gap-7 sm:grid-cols-2 lg:grid-cols-4"
        >
          {feats.map((feat) => (
            <motion.article
              key={feat.heading}
              variants={card}
              whileHover={{ y: -7 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden rounded-2xl border border-border/60 bg-card text-foreground shadow-md transition-shadow duration-300 hover:shadow-xl"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={feat.image}
                  alt={feat.heading}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="flex flex-col gap-1.5 px-4 py-5 text-center">
                <h3 className="font-bold">{feat.heading}</h3>
                <p className="text-sm text-muted-foreground">
                  {feat.subHeading}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Features
