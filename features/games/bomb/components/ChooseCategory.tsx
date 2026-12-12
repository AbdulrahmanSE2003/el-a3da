"use client"

import { Check } from "lucide-react"

import GenericGuide from "@/components/ui/GenericGuide"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import type { BombCategoryKey } from "@/games/bomb/types"
import { useOptionalSound } from "@/lib/sounds"
import { cn } from "@/lib/utils"
import { BombGameGuide } from "./BombGameGuide"
import CategoryGrid from "./CategoryGrid"
import { CategoryGridSkeleton } from "./CategoryGridSkeleton"

interface ChooseCategoryProps {
  onSelectCategory: (category: BombCategoryKey) => void
  selectedCategory?: BombCategoryKey
  ready: boolean
}

const ChooseCategory = ({
  onSelectCategory,
  selectedCategory,
  ready,
}: ChooseCategoryProps) => {
  const sound = useOptionalSound()
  const isRandomSelected = selectedCategory === "RANDOM"

  const handleSelectRandom = () => {
    if (!ready) return
    sound?.play("uiClick")
    onSelectCategory("RANDOM")
  }

  return (
    <section className="flex w-full flex-col gap-6">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold tracking-[0.25em] text-copper">
            BOMB GAME
          </span>

          <GenericGuide
            title="القنبلة"
            subtitle="جاوب بسرعة ومرر الموبايل قبل ما القنبلة تنفجر فيك!"
          >
            <BombGameGuide />
          </GenericGuide>
        </div>

        <h1 className="mt-2 text-4xl font-black tracking-tight text-ink">
          القنبلة
        </h1>

        <p className="mt-2 text-sm leading-7 text-ink-soft">
          اختار التصنيف، جاوب بسرعة وسلّم الموبايل قبل ما الوقت يخلص!
        </p>
      </div>

      <Separator />

      {/* Categories Selection */}
      <div className="flex flex-col gap-4">
        <h2 className="text-base font-black text-ink">
          عايزين تتسألوا في إيه؟
        </h2>

        {/* Random Category */}
        {!ready ? (
          <div className="flex items-center gap-3 rounded-xl border-2 border-ink/15 bg-paper-warm p-4">
            <Skeleton className="size-11 rounded-lg" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-3 w-48 max-w-full" />
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleSelectRandom}
            aria-pressed={isRandomSelected}
            className={cn(
              "group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border-2 p-4 text-right transition-all duration-150 active:scale-[0.99]",
              isRandomSelected
                ? "shadow-brutal border-ink bg-primary/15"
                : "border-ink/20 bg-paper-warm hover:shadow-brutal hover:border-ink"
            )}
          >
            <div className="flex items-center gap-3.5">
              <span
                className="flex size-11 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-paper text-2xl transition-transform group-hover:scale-105"
                aria-hidden="true"
              >
                🎲
              </span>

              <div className="flex flex-col">
                <span className="text-base font-black text-ink">عشوائي</span>
                <span className="text-xs font-semibold text-ink-soft">
                  أسئلة ميكس وعشوائية من كل التصنيفات
                </span>
              </div>
            </div>

            {isRandomSelected && (
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-ink text-paper">
                <Check className="size-4 stroke-[2.5]" />
              </span>
            )}
          </button>
        )}

        {/* Regular Categories */}
        {!ready ? (
          <CategoryGridSkeleton />
        ) : (
          <CategoryGrid
            selectedCategory={selectedCategory}
            ready={ready}
            onSelectCategory={onSelectCategory}
          />
        )}
      </div>
    </section>
  )
}

export default ChooseCategory
