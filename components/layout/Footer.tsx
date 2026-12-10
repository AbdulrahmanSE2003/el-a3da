"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  SiInstagram,
  SiFacebook,
  SiTiktok,
} from "@icons-pack/react-simple-icons"
import { ArrowUpLeft } from "lucide-react"
import LogoDark from "@/public/images/app-icon.jpeg"
import LogoLight from "@/public/images/app-icon-light.jpeg"
import footerIllustration from "@/public/images/illustrations/footer.png"

import { MotionArt } from "@/features/marketing/shared/MotionArt"

const groups = [
  {
    title: "القعدة",
    links: [
      { label: "عن القعدة", href: "/about" },
      { label: "الألعاب", href: "/platform/games" },
      { label: "التحديثات", href: "/changelog" },
    ],
  },
  {
    title: "ابدأ",
    links: [
      { label: "ابدأ القعدة", href: "/platform" },
      { label: "حمّل التطبيق", href: "/download" },
      { label: "الأسئلة الشائعة", href: "/download#faq" },
    ],
  },
  {
    title: "المساعدة والقانون",
    links: [
      { label: "ابعت ملاحظاتك", href: "/platform/feedback" },
      { label: "الخصوصية", href: "/privacy" },
      { label: "الشروط", href: "/terms" },
    ],
  },
]

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/ela3da9/",
    icon: SiInstagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/Ela3da9/",
    icon: SiFacebook,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@ela3da0",
    icon: SiTiktok,
  },
]

const containerVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
      staggerChildren: 0.12,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
}

const Footer = () => {
  return (
    <footer dir="rtl" className="mt-auto px-6 pt-12 pb-6 sm:px-12">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto max-w-7xl"
      >
        {/* Main Footer */}
        <div className="grid gap-10 border-b border-border pb-10 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          {/* Brand */}
          <motion.div variants={itemVariants} className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative size-12 overflow-hidden rounded-lg">
                <Image
                  src={LogoDark}
                  alt="القعدة"
                  fill
                  sizes="48px"
                  className="object-cover dark:hidden"
                />
                <Image
                  src={LogoLight}
                  alt="القعدة"
                  fill
                  sizes="48px"
                  className="hidden object-cover dark:block"
                />
              </div>

              <span className="text-2xl font-black tracking-tight">القعدة</span>
            </Link>

            <p className="text-sm font-black text-copper">
              كل قعدة وليها حكاية.
            </p>

            <p className="max-w-sm text-sm leading-7 text-muted-foreground">
              منصة ترفيه اجتماعي بتجمع الشلة. الموبايل في نص القعدة… <br />
              مش في إيد كل واحد لوحده.
            </p>

            <div className="flex items-center gap-3 pt-1">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="hover:text-accent-theme-foreground flex size-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-accent-theme hover:bg-accent-theme"
                >
                  <Icon className="size-4.5" />
                </a>
              ))}
            </div>
          </motion.div>

          {groups.map((group) => (
            <motion.div
              key={group.title}
              variants={itemVariants}
              className="space-y-5"
            >
              <h3 className="text-sm font-bold text-foreground">
                {group.title}
              </h3>

              <nav className="flex flex-col items-start gap-3">
                {group.links.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-accent-theme"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </motion.div>
          ))}
        </div>

        {/* Bottom Bar */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center justify-between gap-4 pt-6 text-xs text-muted-foreground sm:flex-row"
        >
          <p dir="ltr">
            © {new Date().getFullYear()} Qa3da. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link
              href="/privacy"
              className="transition-colors hover:text-accent-theme"
            >
              سياسة الخصوصية
            </Link>

            <Link
              href="/terms"
              className="transition-colors hover:text-accent-theme"
            >
              شروط الاستخدام
            </Link>

            <Link
              href="/"
              className="group flex items-center gap-2 transition-colors hover:text-accent-theme"
            >
              كل قعدة وليها حكاية.{" "}
              <ArrowUpLeft className="size-3 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  )
}

export default Footer
