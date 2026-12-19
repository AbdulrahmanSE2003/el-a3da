export async function submitOnce(
  busy: { current: boolean },
  submit: () => Promise<void>
) {
  if (busy.current) return
  busy.current = true
  try {
    await submit()
  } finally {
    busy.current = false
  }
}
