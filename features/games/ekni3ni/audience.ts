/**
 * قواعد جمهور لعبة "اقنعني".
 * مصدر واحد للحقيقة: التصفية عند اختيار النقطة، واللي بيتعرض للاعب، وحساب النجاح.
 * التصنيف: 'all' أو بدون تصنيف أو غير رقمي ⇒ كل اللاعبين ما عدا البائع.
 * بتصنيف رقمي: الرقم نفسه.
 */

type SellCategory = string | undefined

/** عدد المصوّتين المتاحين: كل اللاعبين ما عدا البائع. */
export function getVoterCount(playerCount: number): number {
  return Math.max(0, playerCount - 1)
}

/** عدد اللاعبين التانيين اللي لازم يتقنعوا حسب التصنيف. */
export function getRequiredConvincedVoters(
  category: SellCategory,
  playerCount: number
): number {
  const voterCount = getVoterCount(playerCount)

  if (category === undefined || category === 'all') return voterCount

  const trimmed = category.trim()
  if (trimmed === '') return voterCount

  const numeric = Number(trimmed)
  return Number.isFinite(numeric) ? numeric : voterCount
}

/** نقطة البيع بتتاح بس لو المطلوب منها ممكن الوصول له. */
export function isSellPointEligible(
  category: SellCategory,
  playerCount: number
): boolean {
  return getRequiredConvincedVoters(category, playerCount) <= getVoterCount(playerCount)
}

/** نص عربي متوافق مع حد النجاح. */
export function getAudienceRequirementLabel(
  category: SellCategory,
  playerCount: number
): string {
  const required = getRequiredConvincedVoters(category, playerCount)
  if (required >= getVoterCount(playerCount)) return 'كل القاعدين'
  return `لازم تقنع ${required} لاعبين`
}
