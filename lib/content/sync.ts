/**
 * منسّق مزامنة المحتوى.
 *
 * مسؤول عن: قراءة النسخ المحلية → جلب نسخ السيرفر → مقارنة → تنزيل
 * المجموعات اللي اتغيّرت بس → التحقق → التفعيل الآمن.
 *
 * الملف ده مستقل تمامًا عن محرّك اللعبة وعن الداشبورد، وما بيعرفش حاجة
 * عن أي UI. أي failures بترجع كـ نتيجة منظّمة بدل ما ترمي للـ caller.
 */

import {
  parseContentSetResponse,
  parseContentVersionsResponse,
  type ContentSetId,
  type ContentSetVersion,
} from "./types"
import {
  readCachedVersions,
  writeCachedSet,
  isContentCacheSupported,
} from "./cache"
import { contentChangeEvent, removeStaleSnapshots } from "./provider"

export type SyncSetStatus =
  | "updated"
  | "unchanged"
  | "invalid-payload"
  | "fetch-failed"
  | "cache-write-failed"

export interface SyncSetResult {
  id: ContentSetId
  status: SyncSetStatus
  /** النسخة اللي بقت فعّالة محليًا بعد العملية (لو معروفة). */
  version?: string
}

export interface SyncResult {
  ok: boolean
  /** true لو الفحص نفسه فشل (أوفلاين/النسخ ما وصلتش). */
  skipped: boolean
  sets: SyncSetResult[]
}

const VERSIONS_URL = "/api/content/versions"
const SET_URL = (id: ContentSetId) =>
  `/api/content/sets/${encodeURIComponent(id)}`

/** مهلة الطلب — من غيرها ممكن الطلب يعلّق على شبكة سيئة. */
const REQUEST_TIMEOUT_MS = 10_000

/**
 * أقل مدة بين فحصين متتاليين لما الشبكة تكون فشلت.
 * بيمنع "retry storm" على اتصال غير مستقر لما الـ app يرجع foreground
 * أو الـ online event يتكرر.
 */
const FAILURE_COOLDOWN_MS = 60_000

let inFlight: Promise<SyncResult> | null = null
let lastAttemptAt = 0
let lastAttemptFailed = false

/** محاولات إضافية للفشل المؤقت (5xx/timeout/شبكة) — بإجمالي 3 محاولات. */
const TRANSIENT_RETRIES = 2
/** أساس الـ backoff بين المحاولات المؤقتة. */
const RETRY_BASE_DELAY_MS = 400

type FetchOutcome =
  | { kind: "ok"; data: unknown }
  /** فشل مؤقت: شبكة، timeout، أو 5xx — يستحق إعادة محاولة. */
  | { kind: "transient" }
  /** فشل دائم: 4xx — إعادة المحاولة مش هتفرق. */
  | { kind: "permanent"; status: number }

/** ردود 5xx أو 429 مؤقتة بطبيعتها؛ الباقي من 4xx دائم. */
function isTransientStatus(status: number): boolean {
  return status >= 500 || status === 408 || status === 429
}

async function fetchOnce(url: string): Promise<FetchOutcome> {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(url, {
      // لازم نتخطى كاش الـ service worker والكاش الوسيط: نسخة قديمة
      // معناها قرار مزامنة غلط.
      cache: "no-store",
      signal: controller.signal,
      headers: { Accept: "application/json" },
    })

    if (!response.ok) {
      return isTransientStatus(response.status)
        ? { kind: "transient" }
        : { kind: "permanent", status: response.status }
    }

    // جسم مالوش معنى (مش JSON) يعتبر فشل دائم للمحتوى ده، مش مؤقت.
    try {
      return { kind: "ok", data: (await response.json()) as unknown }
    } catch {
      return { kind: "permanent", status: response.status }
    }
  } catch {
    // أخطاء الشبكة و AbortError مؤقتة.
    return { kind: "transient" }
  } finally {
    clearTimeout(timeout)
  }
}

const sleep = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms))

/**
 * جلب JSON مع إعادة محاولة محدودة للفشل المؤقت بس.
 *
 * الهدف: ما نعتبرش رد 503 أو timeout محتوى تالف، وما نضيّعش محاولة
 * المزامنة كلها بسببها. الفشل الدائم (4xx) ما بيتعادش.
 */
async function fetchJson(url: string): Promise<FetchOutcome> {
  let outcome = await fetchOnce(url)

  for (let attempt = 0; attempt < TRANSIENT_RETRIES; attempt++) {
    if (outcome.kind !== "transient") return outcome
    // backoff بسيط: 400ms ثم 800ms.
    await sleep(RETRY_BASE_DELAY_MS * 2 ** attempt)
    outcome = await fetchOnce(url)
  }

  return outcome
}

/**
 * أقصى عدد مجموعات تُنزَّل في نفس الوقت.
 *
 * السبب: حد صارم يمنع التحميل غير المتوازي (for...of مع await) أو
 * `Promise.all` على كل المجموعات بدون حد، مع كونه أعلى من 1 عشان
 * تُحمَل المجموعات المتغيرة بالتوازي فعليًا، وبينما تبقى حركة
 * التزامن محدودة بسبب طبيعة الطلبات المستقلّة لكل مجموعة.
 */
const MAX_CONCURRENT_DOWNLOADS = 4

/**
 * تنزيل مجموعة واحدة (نسختها الجديدة) وكتابتها في الكاش.
 * في كل الأحوال بنسيب آخر نسخة سليمة زي ما هي.
 */
async function processRemoteSet(
  remoteSet: ContentSetVersion,
  localVersion: string | undefined
): Promise<SyncSetResult> {
  const { id } = remoteSet

  const payloadOutcome = await fetchJson(SET_URL(id))

  // فشل مؤقت أو دائم: بنسيب آخر نسخة سليمة زي ما هي.
  if (payloadOutcome.kind !== "ok") {
    return { id, status: "fetch-failed", version: localVersion }
  }

  const payload = parseContentSetResponse(payloadOutcome.data, id)

  // رد وصل بس شكله تالف أو ناقص: بنسيب آخر نسخة سليمة زي ما هي.
  if (!payload) {
    return { id, status: "invalid-payload", version: localVersion }
  }

  // نفس النسخة اللي وصلتنا (اتغيّرت بين الفحص والتنزيل) —
  // بنعتبرها غير متغيرة لو المحتوى عندنا بنفس النسخة.
  if (payload.version === localVersion) {
    return { id, status: "unchanged", version: localVersion }
  }

  const written = await writeCachedSet({
    id: payload.id,
    version: payload.version,
    questions: payload.questions,
    savedAt: Date.now(),
  })

  if (written) {
    removeStaleSnapshots(payload.id, payload.version)
    contentChangeEvent.dispatchEvent(
      new CustomEvent("contentversionchange", {
        detail: { id: payload.id, version: payload.version },
      })
    )
  }

  return {
    id,
    status: written ? "updated" : "cache-write-failed",
    // لو الكتابة فشلت، النسخة الفعّالة لسه القديمة.
    version: written ? payload.version : localVersion,
  }
}

/**
 * خريطة على مصفوفة بحد أقصى من المكدس المتزامن.
 * النتيجة تبقى مرتبة حسب المدخل.
 */
async function mapWithConcurrency<T, R>(
  items: readonly T[],
  limit: number,
  fn: (item: T) => Promise<R>
): Promise<R[]> {
  const results: R[] = new Array(items.length)
  let next = 0
  const workerCount = Math.min(limit, items.length)
  const workers = Array.from({ length: workerCount }, async () => {
    while (next < items.length) {
      const index = next
      next += 1
      results[index] = await fn(items[index])
    }
  })
  await Promise.all(workers)
  return results
}

async function runSync(): Promise<SyncResult> {
  if (!isContentCacheSupported()) {
    return {
      ok: false,
      skipped: true,
      sets: [],
    }
  }

  const versionsOutcome = await fetchJson(VERSIONS_URL)
  const remote =
    versionsOutcome.kind === "ok"
      ? parseContentVersionsResponse(versionsOutcome.data)
      : null

  if (!remote) {
    return { ok: false, skipped: true, sets: [] }
  }

  const localVersions = await readCachedVersions()
  // النتائج تبقى مرتبة حسب remote.sets (نفس الترتيب قبل التحسين).
  const results: Array<SyncSetResult | undefined> = new Array(
    remote.sets.length
  )
  // المجموعات اللي لازم تنزَّل (اختلاف النسخة) — تنزَّل متزامنة بحد أقصى.
  const pending: Array<{
    index: number
    remoteSet: ContentSetVersion
    localVersion: string | undefined
  }> = []

  for (let i = 0; i < remote.sets.length; i++) {
    const remoteSet = remote.sets[i]
    const { id, version } = remoteSet
    const localVersion = localVersions[id]

    // المجموعة سليمة محليًا وبنفس النسخة → مننزّلهاش تاني.
    if (localVersion === version) {
      results[i] = { id, status: "unchanged", version }
    } else {
      pending.push({ index: i, remoteSet, localVersion })
    }
  }

  if (pending.length > 0) {
    const processed = await mapWithConcurrency(
      pending,
      MAX_CONCURRENT_DOWNLOADS,
      async (item) => processRemoteSet(item.remoteSet, item.localVersion)
    )
    for (let i = 0; i < processed.length; i++) {
      results[pending[i].index] = processed[i]
    }
  }

  const setResults = results.filter(
    (r): r is SyncSetResult => r !== undefined
  )

  return {
    ok: setResults.every(
      (r) =>
        r.status !== "invalid-payload" &&
        r.status !== "cache-write-failed" &&
        r.status !== "fetch-failed"
    ),
    skipped: false,
    sets: setResults,
  }
}

/**
 * فحص وتحديث المحتوى. نداءات متزامنة بتتدمج في نفس العملية الجارية.
 *
 * البدء من `ContentSyncBootstrap` بيتم عند الإقلاع وعند رجوع التطبيق
 * للواجهة وعند رجوع الشبكة؛ الـ cooldown بيمنع تكرار المحاولات الفاشلة.
 */
export function syncContent(options?: {
  force?: boolean
  bypassInterval?: boolean
}): Promise<SyncResult> {
  if (inFlight) return inFlight

  const now = Date.now()
  if (
    !options?.force &&
    lastAttemptFailed &&
    now - lastAttemptAt < FAILURE_COOLDOWN_MS
  ) {
    return Promise.resolve({ ok: false, skipped: true, sets: [] })
  }

  const promise = (async () => {
    lastAttemptAt = Date.now()
    const result = await runSync()
    lastAttemptFailed = result.skipped || !result.ok
    return result
  })()

  inFlight = promise

  // بنصفّر الـ in-flight بعد ما تخلص، عشان أي نداء جديد يبدأ من جديد.
  promise.finally(() => {
    if (inFlight === promise) inFlight = null
  })

  return promise
}

/** إعادة ضبط الحالة الداخلية — للتشخيص/الاختبارات فقط. */
export function resetContentSyncState(): void {
  inFlight = null
  lastAttemptAt = 0
  lastAttemptFailed = false
}
