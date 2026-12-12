const FLAG_REGEX = /\[\[FLAG:([A-Z]{2})\]\]/

export function getFlagPath(code: string): string | undefined {
  const normalized = code.trim().toUpperCase()
  if (!FLAG_REGEX.test(normalized)) {
    return undefined
  }
  return `/images/flags/${normalized}.png`
}
