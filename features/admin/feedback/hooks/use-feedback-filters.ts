"use client"

import { useCallback, useEffect, useRef, useState, useTransition } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { buildQueryUrl } from "../../questions/lib/build-query-url"

export function useFeedbackFilters(query: string) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  /** Draft input value — updated instantly on every keystroke. */
  const [draft, setDraft] = useState(query)
  /** Last value committed to the URL — prevents overwriting mid-typing. */
  const [committed, setCommitted] = useState(query)
  const [isPending, startTransition] = useTransition()

  /** Latest draft value, synced after render so the sync effect can read it
   *  without making `draft` a dependency (which would re-run the effect on
   *  every keystroke and risk overwriting live input during navigation). */
  const draftRef = useRef(draft)
  useEffect(() => {
    draftRef.current = draft
  }, [draft])

  const buildHref = useCallback(
    (updates: Record<string, string | null>) =>
      buildQueryUrl(
        pathname,
        new URLSearchParams(searchParams.toString()),
        updates
      ),
    [pathname, searchParams]
  )

  const navigate = useCallback(
    (updates: Record<string, string | null>) => {
      startTransition(() => {
        router.push(buildHref(updates), { scroll: false })
      })
    },
    [buildHref, router]
  )

  /**
   * Debounced commit: draft → URL after 300ms of no keystrokes.
   * Only the latest draft is committed; outdated timeouts are cancelled.
   */
  useEffect(() => {
    if (draft === committed) return

    const timeout = setTimeout(() => {
      router.replace(
        buildHref({
          q: draft.trim() || null,
          page: null,
        }),
        { scroll: false }
      )
      setCommitted(draft)
    }, 300)

    return () => clearTimeout(timeout)
  }, [draft, committed, buildHref, router])

  /**
   * External URL sync: query → local state.
   * Runs when the URL changes from outside this hook (back/forward, status
   * filter changes, etc.). Only overwrites the draft if the user has no
   * pending uncommitted changes (draft === committed).
   *
   * NOTE: `draft` is intentionally NOT in the dependency array. The effect
   * must not re-run on every keystroke, because during navigation windows
   * `query` can lag behind `committed`, causing the effect to overwrite the
   * user's live input with a stale URL value.
   */
  useEffect(() => {
    if (committed === query) return

    // Sync external URL state to local state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCommitted(query)

    // Only sync draft to the URL value when there are no pending changes.
    // draftRef.current is accurate because this effect only runs when query
    // or committed changes, not on keystrokes.
    if (draftRef.current === committed) {
      setDraft(query)
    }
  }, [query, committed])

  return { search: draft, setSearch: setDraft, isPending, navigate }
}
