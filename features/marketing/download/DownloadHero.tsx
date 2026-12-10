"use client"

import {
  ArrowDownToLine,
  ArrowLeft,
  Apple,
  Globe,
  Smartphone,
} from "lucide-react"
import Link from "next/link"

import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import {
  ANDROID_APK_URL,
  CTA_LABELS,
  HAS_ANDROID_APK,
  MARKETING_LINKS,
} from "@/lib/marketing/config"

import downloadIllu from "@/public/images/illustrations/download.png"

import { DotGrid, GoldBlob } from "../shared/Decor"
import { Eyebrow } from "../shared/Eyebrow"
import { Mark } from "../shared/Mark"
import { MotionArt } from "../shared/MotionArt"
import { StaggerGroup, StaggerItem } from "../shared/Reveal"

const platforms = [
  { icon: Smartphone, label: "Android", note: "التطبيق الكامل" },
  { icon: Globe, label: "الويب", note: "تجربة من المتصفح" },
  { icon: Apple, label: "iOS", note: "مش متاح حاليًا" },
]

export default function DownloadHero() {
  return (
    <section className="relative overflow-hidden px-6 pt-28 pb-14 lg:px-10 lg:pt-32">
      <GoldBlob className="-top-12 -right-16 size-80 sm:size-96" />
      <DotGrid className="top-32 left-4 hidden sm:grid" columns={4} rows={4} />

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <StaggerGroup className="relative z-10 text-center lg:text-right">
          <StaggerItem>
            <Eyebrow>التحميل</Eyebrow>
          </StaggerItem>

          <StaggerItem>
            <h1 className="mt-6 text-4xl leading-[1.15] font-black tracking-tight text-ink sm:text-5xl lg:text-6xl">
              تطبيق القعدة
              <br className="hidden sm:block" /> <Mark>للأندرويد</Mark>.
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mx-auto mt-6 max-w-xl text-base leading-9 text-ink-soft sm:text-lg lg:mx-0">
              نزّل تطبيق الأندرويد والعب الألعاب المدعومة من غير إنترنت. ولو
              عايز تجرب الأول، افتح القعدة على الويب من غير أي تحميل.
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              {HAS_ANDROID_APK ? (
                <Button
                  asChild
                  variant="marketing"
                  className="rounded-full px-6 py-6 transition-transform duration-300 hover:-translate-y-1"
                >
                  <a
                    href={ANDROID_APK_URL ?? "#android"}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {CTA_LABELS.androidDownload}
                    <ArrowDownToLine className="size-4 stroke-accent-theme" />
                  </a>
                </Button>
              ) : (
                <Button
                  asChild
                  variant="marketing"
                  className="rounded-full px-6 py-6 transition-transform duration-300 hover:-translate-y-1"
                >
                  <Link href={MARKETING_LINKS.play}>
                    {CTA_LABELS.webTrial}
                    <ArrowLeft className="size-4 stroke-accent-theme" />
                  </Link>
                </Button>
              )}

              <Button variant="marketingOutline" asChild>
                <Link
                  href={HAS_ANDROID_APK ? MARKETING_LINKS.play : "#android"}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-bold transition-all duration-300 hover:border-copper hover:bg-copper/10"
                >
                  {HAS_ANDROID_APK ? (
                    CTA_LABELS.webTrial
                  ) : (
                    <>
                      طريقة التثبيت
                      <ArrowDownToLine className="size-4 text-copper" />
                    </>
                  )}
                </Link>
              </Button>
            </div>
          </StaggerItem>

          <StaggerItem>
            <ul className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start">
              {platforms.map(({ icon: Icon, label, note }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card/70 px-3 py-1.5 text-[11px] font-bold text-ink-soft"
                >
                  <Icon className="size-3.5 text-copper" strokeWidth={2} />
                  {label}
                  <span className="text-ink-soft/60">· {note}</span>
                </li>
              ))}
            </ul>
          </StaggerItem>
        </StaggerGroup>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto aspect-square w-full max-w-sm"
        >
          <MotionArt
            src={downloadIllu}
            alt="تطبيق القعدة على الموبايل"
            priority
            reveal={false}
            variant="float"
            duration={7}
            sizes="(max-width: 1024px) 90vw, 42vw"
            className="size-full"
          />
        </motion.div>
      </div>
    </section>
  )
}
