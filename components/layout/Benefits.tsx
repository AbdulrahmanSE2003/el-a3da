"use client"

import { motion } from "framer-motion"
import { ShieldCheck, UserStar, Zap } from "lucide-react"

const benefits = [
  { icon: ShieldCheck, text: "آمن وموثوق", stamp: "100%" },
  { icon: Zap, text: "ألعاب متنوعة", stamp: "وممتعة" },
  { icon: UserStar, text: "تجربة مريحة", stamp: "واستثنائية" },
]

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
}

const item = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
}

const Benefits = () => {
  return (
    <section className="relative -mt-10 bg-rose-gold px-6 py-16 sm:-mt-16 sm:px-10 sm:py-20">
      {/* Organic section transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-10 z-30 overflow-hidden text-rose-gold sm:-top-14"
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
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto grid max-w-5xl gap-6 sm:gap-8 md:grid-cols-3"
      >
        {benefits.map(({ icon: Icon, text, stamp }) => (
          <motion.article
            key={text}
            variants={item}
            whileHover={{ y: -6 }}
            className="flex flex-col items-center gap-3 rounded-3xl border border-border/60 bg-card p-8 text-center text-card-foreground shadow-md transition-shadow duration-300 hover:shadow-xl"
          >
            <div className="flex size-16 items-center justify-center rounded-2xl bg-accent-theme/15 text-accent-theme">
              <Icon
                className="size-8"
                strokeWidth={1.7}
                fill={Icon === Zap ? "currentColor" : "none"}
              />
            </div>

            <h3 className="font-bold">{text}</h3>
            <p className="text-sm text-muted-foreground">{stamp}</p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}

export default Benefits
