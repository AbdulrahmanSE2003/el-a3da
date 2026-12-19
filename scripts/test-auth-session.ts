import assert from "node:assert/strict"
import { mapPlayerSession } from "../lib/auth/session-mapper"
import { createSessionRefresh } from "../lib/auth/refresh"

async function run() {
  const user = { id: "1", email: "test@example.org" }
  for (const data of [
    null, {}, { user }, { session: true, user },
    { session: {}, user: { ...user, id: "" } },
    { session: {}, user: { ...user, email: 123 } },
  ]) {
    assert.deepEqual(mapPlayerSession(data), { status: "guest" })
  }
  assert.deepEqual(mapPlayerSession({ session: {}, user: { ...user, name: "ignored" } }), {
    status: "authenticated", identity: user,
  })

  let time = 0
  let calls = 0
  let finish!: () => void
  const wait = new Promise<void>((resolve) => { finish = resolve })
  const refresh = createSessionRefresh(async () => {
    calls++
    if (calls === 1) await wait
    else throw new Error("offline")
  }, () => time)
  const pending = refresh()
  time = 3600000
  await refresh()
  assert.equal(calls, 1)
  finish()
  await pending
  await refresh()
  await refresh()
  assert.equal(calls, 2)
  time += 3599999
  await refresh()
  assert.equal(calls, 2)
  time++
  await refresh()
  assert.equal(calls, 3)
  console.log("Session mapping and refresh checks passed")
}

void run()
