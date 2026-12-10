"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  SiInstagram,
  SiFacebook,
  SiYoutube,
  SiTiktok,
} from "@icons-pack/react-simple-icons"
import { ArrowUpLeft } from "lucide-react"
import LogoDark from "@/public/images/app-icon.jpeg"
import LogoLight from "@/public/images/app-icon-light.jpeg"

const navigation = [
  { label: "عن القعدة", href: "/about" },
  { label: "التحديثات", href: "/changelog" },
  { label: "الشروط والإستخدام", href: "/terms" },
  { label: "الخصوصية", href: "/privacy" },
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
  // {
  //   label: "YouTube",
  //   href: "https://youtube.com/@your-account",
  //   icon: SiYoutube,
  // },
  {
    label: "YouTube",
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
        <div className="grid gap-10 border-b border-border pb-10 md:grid-cols-[1.5fr_1fr_1fr]">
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

            <p className="max-w-sm text-sm leading-7 text-muted-foreground">
              القعدة أحلى لما نكون كلنا مع بعض. ألعاب وتحديات وضحك يجمعكم في
              مكان واحد.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div variants={itemVariants} className="space-y-5">
            <h3 className="text-sm font-bold text-foreground">اعرف أكتر</h3>

            <nav className="flex flex-col items-start gap-3">
              {navigation.map((item) => (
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

          {/* Socials */}
          <motion.div variants={itemVariants} className="space-y-5">
            <h3 className="text-sm font-bold text-foreground">خليك متابعنا.</h3>

            <p className="text-sm leading-7 text-muted-foreground">
              تابعنا عشان تعرف كل جديد في القعدة.
            </p>

            <div className="flex items-center gap-3">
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
        </div>

        {/* Bottom Bar */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center justify-between gap-4 pt-6 text-xs text-muted-foreground sm:flex-row"
        >
          <p dir="rtl">
            © {new Date().getFullYear()} القعدة. جميع الحقوق محفوظة.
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
