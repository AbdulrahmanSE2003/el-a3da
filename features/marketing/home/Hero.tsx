import { ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import illustration from "@/public/images/hero-illustration.png"
import { Button } from "@/components/ui/button"

const Hero = () => {
  return (
    <section className="mx-auto grid min-h-svh max-w-7xl items-center gap-12 px-6 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-6">
      {/* Copy */}
      <div className="max-w-2xl">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#dea528]/50 px-4 py-2 text-xs font-bold">
          <span className="h-2 w-2 rounded-full bg-[#dea528]" />
          كل قعدة وليها حكاية
        </div>

        <h1 className="text-6xl leading-tight font-black tracking-tight sm:text-7xl lg:text-8xl">
          القعدة
          <br />
          <span className="text-[#dea528]">بتبدأ هنا.</span>
        </h1>

        <p className="mt-7 max-w-xl text-lg leading-9 sm:text-xl">
          أبلكيشن الشلة ، ألعاب، تحديات، مواضيع، ومتعة.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Button
            asChild
            variant={"marketing"}
            className="rounded-[100px] px-6 py-6.5"
          >
            <Link href="/platform">
              ابدأ القعدة
              <ArrowLeft className="size-4 stroke-[#dea528]" />
            </Link>
          </Button>

          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-4 text-sm font-bold transition-colors hover:bg-ink/5"
          >
            اعرف القعدة
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-bold text-neutral-400">
          <span>مش محتاج تسجيل</span>
          <span>•</span>
          <span>مش محتاج حساب</span>
          <span>•</span>
          <span>جمّع صحابك والعب</span>
        </div>
      </div>

      {/* Visual */}
      <div className="relative mx-auto aspect-square w-full max-w-[520px]">
        <Image src={illustration} alt="Hero illustration" fill />
      </div>
    </section>
  )
}

export default Hero
