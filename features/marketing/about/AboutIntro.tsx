import Image from "next/image"
import AboutIllu from "@/public/images/illustrations/about.png"

export default function AboutIntro() {
  return (
    <section
      className={`grid min-h-[90svh] w-full gap-5 overflow-hidden py-16 sm:grid-cols-2`}
    >
      <div className={``}>
        <h1 className="mt-4 text-5xl leading-tight font-black">عن القعدة</h1>
        <h3 className="mt-4 text-4xl leading-tight font-black text-accent-theme">
          أكثر من منصة ألعاب
        </h3>

        <div className="mt-8 space-y-3 text-lg leading-9 text-ink-soft">
          <p>
            القعدة هي مساحة تجمعنا.. نلعب فيها..نضحك.
            <br /> ونصنع ذكريات جديدة مع أصحابنا
          </p>
        </div>
      </div>
      <div className={`w-full`}>
        <Image
          src={AboutIllu}
          className={`scale-125 rotate-y-180`}
          alt="about illustration"
        />
      </div>
    </section>
  )
}
