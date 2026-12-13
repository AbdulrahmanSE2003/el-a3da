"use client"

import { useState } from "react"

const SUBTITLES = [
  "اختار حاجة تفتح الكلام... أو تولّع القعدة.",
  "اللمة حلوة، ناقصها بس نبدأ.",
  "مين جاهز يكشف أوراقه النهاردة؟",
  "سيب الموبايل شوية وخلّي اللعب يبدأ.",
  "قعدة جديدة، ضحك جديد، وحكايات مبتخلصش.",
  "اختار اللعبة وشوف مين هيكسب الجولة دي.",
] as const

function getTimeGreeting(hour: number): string {
  if (hour >= 5 && hour < 12) return "صباح الخير!"
  if (hour >= 12 && hour < 17) return "أهلاً بيك!"
  if (hour >= 17 && hour < 22) return "مساء الخير!"
  return "قعدة سعيدة!"
}

interface HomeGreetingProps {
  userName?: string
}

export function HomeGreeting({ userName }: HomeGreetingProps) {
  const [greeting] = useState(() => getTimeGreeting(new Date().getHours()))
  const [subtitle] = useState<string>(
    () => SUBTITLES[Math.floor(Math.random() * SUBTITLES.length)]
  )
  return (
    <section className="mt-5">
      <h2 className="text-2xl font-black tracking-tight text-ink-glow">
        {greeting}
        {userName ? ` يا ${userName}` : ""}
      </h2>
      <p className="mt-1 text-sm font-medium text-ink-soft/80">{subtitle}</p>
    </section>
  )
}
