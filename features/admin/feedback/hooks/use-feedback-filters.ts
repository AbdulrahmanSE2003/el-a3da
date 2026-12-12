"use client"

import { useCallback, useEffect, useState, useTransition } from "react"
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
   */
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (committed === query) return

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCommitted(query)

    // Don't clobber text the user is actively typing.
    if (draft === committed) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDraft(query)
    }
  }, [query, committed])

  return { search: draft, setSearch: setDraft, isPending, navigate }
}
