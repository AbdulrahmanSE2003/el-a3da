import { test, expect } from "@playwright/test"

test("manual content sync bypasses 24h cooldown and updates IndexedDB", async ({ page }) => {
  // Helper: read IndexedDB casino record
  const readCasinoFromDb = async () => {
    return page.evaluate(() => {
      return new Promise<any>((resolve) => {
        const request = indexedDB.open("qa3da-content", 1)
        request.onsuccess = () => {
          const db = request.result
          const tx = db.transaction("sets", "readonly")
          const store = tx.objectStore("sets")
          const get = store.get("casino")
          get.onsuccess = () => {
            const r = get.result
            resolve(r
              ? { id: r.id, version: r.version, questionCount: r.questions?.length, firstQuestion: r.questions?.[0]?.text }
              : null)
          }
          get.onerror = () => resolve({ error: get.error })
        }
        request.onerror = () => resolve({ error: request.error })
      })
    })
  }

  // Navigate to casino page (component mounts, initial sync may run but will be skipped due to 24h cooldown)
  await page.goto("http://localhost:3001/platform/games/casino")
  await page.waitForTimeout(2000)

  // Read before state
  const before = await readCasinoFromDb()
  console.log("BEFORE SYNC:", JSON.stringify(before, null, 2))

  // Get server version for comparison
  const serverVersions = await page.evaluate(async () => {
    const res = await fetch("/api/content/versions")
    return res.json()
  })
  const serverCasino = (serverVersions as any).sets?.find((s: any) => s.id === "casino")
  console.log("SERVER CASINO VERSION:", serverCasino?.version)

  // Set bypass flag and reload to remount the component
  await page.evaluate(() => {
    ;(window as any).__qa3daForceSync = true
  })
  await page.reload()
  await page.waitForTimeout(5000) // Wait for sync to complete

  // Read after state
  const after = await readCasinoFromDb()
  console.log("AFTER SYNC:", JSON.stringify(after, null, 2))

  // Verify
  console.log("=== CASINO COMPARISON ===")
  console.log("Before version:", before?.version)
  console.log("After version:", after?.version)
  console.log("Server version:", serverCasino?.version)
  console.log("Before question count:", before?.questionCount)
  console.log("After question count:", after?.questionCount)

  expect(after?.version).toBe(serverCasino?.version)
  expect(after?.version).not.toBe(before?.version)
})
