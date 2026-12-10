"use client"

import { Plus } from "lucide-react"

import { Eyebrow } from "../shared/Eyebrow"
import { Reveal } from "../shared/Reveal"

const faqs = [
  {
    q: "هل محتاج أنزّل القعدة من App Store أو Google Play؟",
    a: "لأ. القعدة شغالة دلوقتي من المتصفح على طول، وتقدر تثبّتها على شاشتك الرئيسية كتطبيق. النسخة الأصلية على المتاجر قيد التطوير.",
  },
  {
    q: "هل اللعب أونلاين ولا على نفس الجهاز؟",
    a: "القعدة معمولة أصلاً لللمة: بتفتحوا التطبيق سوا على نفس الموبايل أو التابلت، وكل لعبة ليها طريقة لعبها.",
  },
  {
    q: "هل لازم أعمل حساب أو تسجيل؟",
    a: "لأ خالص. تفتح، تختار اللعبة، وتبدأ. كل حاجة بتتحفظ على جهازك من غير حسابات.",
  },
  {
    q: "هل التطبيق مجاني؟",
    a: "أيوه، كل الألعاب والمحتوى الموجود في القعدة متاح مجاناً، وبنضيف كل فترة حاجات جديدة.",
  },
  {
    q: "هل بيشتغل على الأجهزة القديمة؟",
    a: "بنتأكد إن القعدة خفيفة وسريعة على أجهزة كتير. لو في جهاز معين واجه أي مشكلة، ابعتلنا من صفحة الملاحظات.",
  },
]

export default function DownloadFaq() {
  return (
    <section className="px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <Eyebrow>أسئلة سريعة</Eyebrow>
          <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight text-ink sm:text-4xl">
            قبل ما تحمل… اسأل براحتك.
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
