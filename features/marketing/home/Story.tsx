"use client"

import { motion } from "framer-motion"
import { ArrowUpLeft } from "lucide-react"
import Link from "next/link"
import StoryIllustration from "@/public/images/story.png"
import Image from "next/image"

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
}

const Story = () => {
  return (
    <section className="relative bg-rose-gold px-6 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Organic section transition */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-8 z-30 overflow-hidden text-rose-gold sm:-top-14"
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
        {/* Story copy */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative z-10 mb-3"
        >
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card px-4 py-2 text-xs font-bold"
          >
            <span className="size-2 rounded-full bg-ink-glow" />
            كل قعدة وليها حكاية
          </motion.div>

          <h2 className="mt-3 max-w-xl text-4xl leading-tight font-black tracking-tight text-foreground sm:text-5xl lg:text-6xl dark:text-accent-theme">
            مش مجرد ألعاب...
          </h2>

          <p className="mt-8 max-w-lg text-base leading-9 text-foreground sm:text-lg dark:text-background">
            كلنا بنحب اللمة، والضحك، والتحديات اللي بتفضل نفتكرها. لكن ساعات
            بنحتاج حاجة تكسر الروتين وتبدأ الكلام.
          </p>

          <p className="mt-4 max-w-lg text-base leading-9 text-foreground sm:text-lg dark:text-background">
            من هنا بدأت القعدة. مكان يجمع الشلة في تجربة واحدة؛ ألعاب، تحديات،
            ومواضيع تفتح ألف حكاية. لأن أحلى اللحظات مش محتاجة تخطيط... محتاجة
            قعدة حلوة وبس.
          </p>

          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-2 font-bold text-accent-theme transition-colors hover:text-copper"
          >
            اعرف حكايتنا
            <ArrowUpLeft className="size-4" />
          </Link>
        </motion.div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto aspect-square w-full max-w-lg"
        >
          <Image src={StoryIllustration} alt="El-qa3da story" />
        </motion.div>
      </div>
    </section>
  )
}

export default Story
