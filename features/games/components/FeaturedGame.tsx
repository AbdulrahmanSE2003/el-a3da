import Image from "next/image"
import Link from "next/link"
import { Play } from "lucide-react"
import { GAMES_LIST } from "../data/games"

const FeaturedGame = () => {
  const game = GAMES_LIST[0]

  if (!game) return null

  return (
    <section className="flex flex-col gap-3">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-black text-ink">اختيار القعدة</h3>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-ink/10 bg-card px-2.5 py-0.5 text-[11px] font-semibold text-ink-soft shadow-2xs">
          لازم تجربها
        </span>
      </div>

      {/* Spotlight Card */}
      <Link
        href={game.href!}
        className="group relative flex items-stretch gap-4 overflow-hidden rounded-3xl border border-ink/15 bg-ink p-2 text-paper shadow-md ring-1 ring-paper/10 transition-all duration-200 ring-inset hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-accent-theme focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.99]"
      >
        {/* Subtle ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -start-10 -top-10 h-32 w-32 rounded-full bg-accent-theme/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Game Cover */}
        <div className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-2xl border border-paper-warm/15 bg-paper/5 shadow-sm sm:w-32">
          <Image
            src={game.imageSrc}
            alt={game.title}
            fill
            sizes="(max-width: 640px) 112px, 128px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Content & CTA */}
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-5 py-0.5">
          <div className="space-y-0.5">
            <h4 className="truncate text-lg font-extrabold tracking-tight text-paper">
              {game.title}
            </h4>
            <p className="line-clamp-2 text-xs leading-relaxed text-paper-warm/75">
              {game.description}
            </p>
          </div>

          <div className="flex items-center justify-end">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-theme px-3.5 py-1.5 text-xs font-black text-primary-foreground shadow-xs transition-colors duration-150 group-hover:bg-copper">
              <Play className="size-3 fill-current" />
              <span>ابدأ اللعب</span>
            </span>
          </div>
        </div>
      </Link>
    </section>
  )
}

export default FeaturedGame
