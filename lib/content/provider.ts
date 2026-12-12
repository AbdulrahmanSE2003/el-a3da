/**
 * مزوّد المحتوى — الطبقة الوحيدة اللي اللعبة بتسألها عن محتوى مجموعة.
 *
 * القاعدة الأساسية: **جلسة، نسخة محتوى واحدة**.
 * لما جلسة لعبة تطلب مجموعة، بنرجّع لها snapshot ثابت من نسخة واحدة
 * (الكاش المحلي لو سليم، وإلا الملفات المدمجة). أي مزامنة بتحصل بعد كده
 * بتكتب في الكاش بس — مش بتلمس snapshot أي جلسة شغالة. النسخة الجديدة
 * بتظهر للجلسات اللي بتتبني بعد كده.
 */

import { bombQuestions } from "@/contents/bomb"
import { casinoQuestions } from "@/contents/casino"
import { challenges } from "@/contents/challenges"
import { punishments } from "@/contents/punishments"
import { sheikhQuestions } from "@/contents/sheikh-questions"
import { topics } from "@/contents/topics"
import { zadTopics } from "@/contents/zad"
import { sellPoints } from "@/contents/sell"

import { readCachedSet } from "./cache"
import type { ContentQuestion, ContentSetId } from "./types"

/**
 * مصدر الحقيقة الثابت (fallback). نفس الملفات اللي اللعبة كانت بتستوردها
 * قبل المزامنة، وبنفس الحقول بالظبط.
 */
const BUNDLED: Partial<Record<ContentSetId, readonly ContentQuestion[]>> = {
  bomb: bombQuestions,
  casino: casinoQuestions,
  challenges,
  sheikh: sheikhQuestions,
  topics,
  zad: zadTopics,
  sell: sellPoints,
  punishments,
}

/** نسخة محتوى مجمّدة (frozen) لجلسة واحدة. */
export interface ContentSnapshot {
  id: ContentSetId
  source: "cache" | "bundled"
  version: string | null
  questions: readonly ContentQuestion[]
}

/**
 * ذاكرة صغيرة داخل الصفحة: مجمّدات بنفس (المجموعة + النسخة).
 * بتمنع إعادة بناء الـ arrays، وبتخلي كل الجلسات المبنية على نفس النسخة
 * تشترك في نفس المرجع — أسرع وأقل استهلاكًا للذاكرة.
 */
const snapshotPool = new Map<string, ContentSnapshot>()

const poolKey = (id: ContentSetId, version: string | null) =>
  `${id}@${version ?? "bundled"}`

/**
 * هدف eventos للإعلان عن تحديث كاش مجموعة محتوى.
 * بنستخدمها عشان المكوّنات اللي مُرحَّلة بالفعل تعرف إنّ المحتوى اتغيّر
 * وتعيد تحميل الكاش للجلسات الجديدة بدون ما تؤثر على الجلسات الشغالة.
 */
export const contentChangeEvent = new EventTarget()

function frozenQuestions(
  questions: readonly ContentQuestion[]
): readonly ContentQuestion[] {
  // تجميد السطح: أي محاولة تعديل بتفشل في strict mode بدل ما تعدّل
  // المحتوى بصمت. العناصر نفسها من ملفات/كاش immutable عمليًا.
  return Object.freeze([...questions]) as readonly ContentQuestion[]
}

function bundledSnapshot(id: ContentSetId): ContentSnapshot {
  const key = poolKey(id, null)
  const existing = snapshotPool.get(key)
  if (existing) return existing

  const snapshot: ContentSnapshot = {
    id,
    source: "bundled",
    version: null,
    // A DB-only set may have no bundled file yet. It is still a valid
    // snapshot; games that need it must provide cached content or a bundle.
    questions: frozenQuestions(BUNDLED[id] ?? []),
  }
  snapshotPool.set(key, snapshot)
  return snapshot
}

/**
 * جلب مجموعة محتوى لجلسة جديدة.
 *
 * - لو فيه كاش محلي سليم → بنستخدمه.
 * - غير كده → بنرجع للملفات المدمجة على طول، من غير ما ننتظر الشبكة.
 *
 * بيرجّع دايمًا نتيجة صالحة؛ المجموعات المدمجة عندها fallback فوري،
 * والمجموعات الجديدة اللي في Neon بس تعتمد على الكاش المحلي.
 */
export async function loadContentSnapshot(
  id: ContentSetId
): Promise<ContentSnapshot> {
  const cached = await readCachedSet(id)

  if (cached && cached.questions.length > 0) {
    const key = poolKey(id, cached.version)
    const existing = snapshotPool.get(key)
    if (existing) return existing

    const snapshot: ContentSnapshot = {
      id,
      source: "cache",
      version: cached.version,
      questions: frozenQuestions(cached.questions),
    }
    snapshotPool.set(key, snapshot)
    return snapshot
  }

  return bundledSnapshot(id)
}

/** نسخة البندل المتزامنة — للأماكن اللي محتاجة محتوى فورًا بدون await. */
export function getBundledSnapshot(id: ContentSetId): ContentSnapshot {
  return bundledSnapshot(id)
}

/**
 * إزالة snapshots قديمة لمجموعة معينة من الميموري بول.
 * بنحتفظ بالنسخة المحددة (`keepVersion`) ونحذف الباقي.
 * بيتم استدعاءه بعد ما الكاش يتكتب بنجاح، عشان مينتصرش snapshots قديمة.
 */
export function removeStaleSnapshots(
  id: ContentSetId,
  keepVersion: string | null
): void {
  const keepKey = poolKey(id, keepVersion)
  for (const key of snapshotPool.keys()) {
    if (key.startsWith(`${id}@`) && key !== keepKey) {
      snapshotPool.delete(key)
    }
  }
}

/**
 * بناء deck من snapshot. نفس آلية `createContentDeck` بالظبط
 * (Fisher-Yates + refill) — اللعبة بتاخد `questions` كـ array عادي.
 */
export function snapshotQuestions(
  snapshot: ContentSnapshot
): ContentQuestion[] {
  const questions = [...snapshot.questions]

  for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))

    ;[questions[i], questions[j]] = [questions[j], questions[i]]
  }

  return questions
}
