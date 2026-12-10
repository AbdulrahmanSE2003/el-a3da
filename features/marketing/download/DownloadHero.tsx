"use client"

import {
  ArrowLeft,
  ArrowDownToLine,
  Apple,
  Globe,
  Smartphone,
} from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"

import { DotGrid, GoldBlob, RoseBlob } from "../shared/Decor"
import { Eyebrow } from "../shared/Eyebrow"
import { Mark } from "../shared/Mark"
import { StaggerGroup, StaggerItem } from "../shared/Reveal"
import Image from "next/image"

import downloadIllu from "@/public/images/illustrations/download.png"

const platforms = [
  { icon: Smartphone, label: "Android" },
  { icon: Apple, label: "iPhone" },
  { icon: Globe, label: "المتصفح" },
]

export default function DownloadHero() {
  return (
    <section className="relative overflow-hidden px-6 pt-28 pb-14 lg:px-10 lg:pt-32">
      <GoldBlob className="-top-12 -right-16 size-80 sm:size-96" />
      <RoseBlob className="bottom-0 -left-24 size-72" />
      <DotGrid className="top-32 left-4 hidden sm:grid" columns={4} rows={4} />

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <StaggerGroup className="relative z-10 text-center lg:text-right">
          <StaggerItem>
            <Eyebrow>التحميل</Eyebrow>
          </StaggerItem>

          <StaggerItem>
            <h1 className="mt-6 text-4xl leading-[1.15] font-black tracking-tight text-ink sm:text-5xl lg:text-6xl">
              حمّل التطبيق
              <br className="hidden sm:block" />{" "}
              <Mark className="text-ink-glow">القعدة معاك</Mark> في أي مكان!
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mx-auto mt-6 max-w-xl text-base leading-9 text-ink-soft sm:text-lg lg:mx-0">
              حمّل القعدة دلوقتي، واستمتع بتجربة سريعة مختلفة. ابدأ من المتصفح
              على طول، أو ثبّتها على شاشتك الرئيسية.
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Button
                asChild
                variant="marketing"
                className="rounded-full px-6 py-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <Link href="/platform">
                  ابدأ القعدة
                  <ArrowLeft className="size-4 stroke-accent-theme" />
                </Link>
              </Button>

              <Button variant="marketingOutline" asChild>
                <Link
                  href="#install"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-bold transition-all duration-300 hover:border-copper hover:bg-copper/10"
                >
                  <ArrowDownToLine className="size-4 text-copper" />
                  طريقة التثبيت
                </Link>
              </Button>
            </div>
          </StaggerItem>

          <StaggerItem>
            <ul className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start">
              {platforms.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card/70 px-3 py-1.5 font-mono text-[11px] font-bold text-ink-soft"
                >
                  <Icon className="size-3.5 text-copper" strokeWidth={2} />
                  {label}
                </li>
              ))}
            </ul>
          </StaggerItem>
        </StaggerGroup>

        <div className="relative h-full w-full">
          <Image
            src={downloadIllu}
            priority
            className={`object-cover`}
            alt="download"
            fill
          />
        </div>
      </div>
    </section>
  )
}
