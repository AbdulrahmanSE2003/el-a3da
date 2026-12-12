import { ContentItem as BaseContentItem } from "@/lib/content/types"

export interface ContentItem extends BaseContentItem {
  id: string
  text: string
}

export type ContentDeck<T extends ContentItem> = {
  next: () => T
  reset: (nextItems?: T[]) => void
  remaining: () => number
}

/**
 * Calculate a stable seed from the item IDs so shuffling is deterministic
 * across server and client renders (no hydration mismatch).
 */
const seedFromItems = (items: ContentItem[]): number => {
  let hash = 0
  for (const item of items) {
    const id = String(item.id)
    for (let i = 0; i < id.length; i++) {
      hash = (hash << 5) - hash + id.charCodeAt(i)
      hash |= 0 // Convert to 32bit integer
    }
  }
  return hash
}

/** Simple xorshift32 PRNG — deterministic given the same seed. */
const createSeededRandom = (seed: number) => {
  let state = seed !== 0 ? seed : 1
  return () => {
    state ^= state << 13
    state ^= state >>> 17
    state ^= state << 5
    return (state >>> 0) / 0xffffffff
  }
}

export const createContentDeck = <T extends ContentItem>(
  items: T[]
): ContentDeck<T> => {
  let source: T[] = items
  let deck: T[] = []
  let index = 0

  const shuffle = (items: T[]) => {
    const shuffled = [...items]
    const random = createSeededRandom(seedFromItems(items))

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1))

      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }

    return shuffled
  }

  const refill = () => {
    deck = shuffle(source)
    index = 0
  }

  refill()

  return {
    next: (): T => {
      if (index >= deck.length) {
        refill()
      }

      return deck[index++]
    },

    /**
     * إعادة البناء. بتمرير `nextItems` بتبدّل مصدر المحتوى — بتُستخدم
     * لما كاش المحلي يوفّر نسخة أحدث من البندل قبل بداية جلسة اللعب.
     */
    reset: (nextItems?: T[]) => {
      if (nextItems) source = nextItems
      refill()
    },

    remaining: () => deck.length - index,
  }
}
