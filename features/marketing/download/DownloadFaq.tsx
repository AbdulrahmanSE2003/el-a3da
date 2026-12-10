"use client"

import { Plus } from "lucide-react"

import { Eyebrow } from "../shared/Eyebrow"
import { Reveal } from "../shared/Reveal"

const faqs = [
  {
    q: "التطبيق متاح على iPhone؟",
    a: "لأ دلوقتي. تطبيق القعدة متاح للأندرويد، ومنصة الويب بتفتح من أي متصفح. نسخة iOS مش متاحة حاليًا.",
  },
  {
    q: "هل لازم أعمل حساب أو تسجيل؟",
    a: "للعب الأساسي لأ. الحسابات قريبًا، وهتفتح لك الملف الشخصي والأصدقاء والإنجازات. لحد ساعتها تقدر تلعب من غير تسجيل.",
  },
  {
    q: "هل التطبيق بيشتغل من غير إنترنت؟",
    a: "الألعاب المدعومة على تطبيق الأندرويد بتشتغل من غير إنترنت. المحتوى بيتحدّث لما النت يرجع. الويب بيحتاج إنترنت ومش بيشتغل أوفلاين.",
  },
  {
    q: "هل التطبيق مجاني؟",
    a: "الألعاب الأساسية متاحة مجانًا دلوقتي. لو في أي تغيير في المستقبل هنوضحه قبل ما يحصل.",
  },
  {
    q: "إزاي أثبّت ملف APK بأمان؟",
    a: "نزّل الملف من لينك التحميل الرسمي بس، واتأكد إن اسم الملف والمصدر صح. لو الموبايل حذّرك من التثبيت من مصدر خارجي، ده طبيعي لأي تطبيق مش من المتجر — اسمح بالتثبيت للملف ده، وبعدها اقفل الصلاحية تاني لو حبيت.",
  },
  {
    q: "هل بيشتغل على الأجهزة القديمة؟",
    a: "بنحاول نخلي القعدة خفيفة على أكبر عدد من الأجهزة. لو جهاز معين واجه مشكلة، ابعتلنا من صفحة الملاحظات وهنشوفها.",
  },
]

export default function DownloadFaq() {
  return (
    <section id="faq" className="scroll-mt-24 px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <Eyebrow>أسئلة سريعة</Eyebrow>
          <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight text-ink sm:text-4xl">
            قبل ما تبدأ… اسأل براحتك.
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-9 divide-y divide-border/70 overflow-hidden rounded-[1.75rem] border border-border/70 bg-card">
            {faqs.map((faq) => (
              <details key={faq.q} className="group px-5 py-4 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  <span className="text-sm leading-7 font-black text-ink sm:text-base">
                    {faq.q}
                  </span>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-background/60 text-copper transition-transform duration-300 group-open:rotate-45 group-open:border-copper/50 group-open:bg-copper/10">
                    <Plus className="size-4" strokeWidth={2.5} />
                  </span>
                </summary>

                <p className="mt-3 max-w-2xl text-sm leading-8 text-ink-soft">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
