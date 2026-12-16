#!/usr/bin/env tsx
/**
 * test-feedback-body-limit — regression tests for the feedback POST route's
 * request body size enforcement.
 *
 * The route must reject oversized payloads based on the actual body bytes,
 * even when the content-length header is missing or wrong. Run with:
 *   node --conditions=react-server --import tsx scripts/test-feedback-body-limit.ts
 */

import { POST } from "@/app/api/feedback/route";

const URL = "http://localhost/api/feedback";
const MAX_JSON_BYTES = 32 * 1024;

let passes = 0;
let failures = 0;

function check(label: string, ok: boolean, detail = "") {
  if (ok) {
    passes++;
    console.log(`  ✓ ${label}`);
  } else {
    failures++;
    console.log(`  ✗ ${label}${detail ? ` — ${detail}` : ""}`);
  }
}

let ipCounter = 0;

function makeRequest(body: BodyInit, extraHeaders: Record<string, string> = {}) {
  ipCounter += 1;
  return new Request(URL, {
    method: "POST",
    body,
    headers: {
      "x-forwarded-for": `198.51.100.${ipCounter}`,
      ...extraHeaders,
    },
  });
}

async function callRoute(request: Request) {
  const response = await POST(request);
  const text = await response.text();
  let json: unknown = null;
  try {
    json = JSON.parse(text);
  } catch {
    // not JSON
  }
  return { status: response.status, json };
}

function describe(res: { status: number; json: unknown }) {
  return `status=${res.status} json=${JSON.stringify(res.json)}`;
}

console.log("=== Feedback body-limit regression tests ===\n");

// 1. Normal request (honeypot) → ok:true.
{
  const res = await callRoute(makeRequest(JSON.stringify({ website: "spam" })));
  check(
    "normal request → 200 { ok: true }",
    res.status === 200 && (res.json as { ok?: boolean })?.ok === true,
    describe(res)
  );
}

// 2. Request exceeding the limit with a correct content-length → 413 early.
{
  const big = "x".repeat(MAX_JSON_BYTES + 1);
  const res = await callRoute(
    makeRequest(big, { "content-length": String(MAX_JSON_BYTES + 1) })
  );
  check(
    "oversized with correct content-length → 413 size error",
    res.status === 413 &&
      (res.json as { ok?: boolean; error?: string })?.error ===
        "حجم البيانات كبير جدًا.",
    describe(res)
  );
}

// 3. Request exceeding the limit with missing content-length → 413 (runtime check).
{
  const big = "x".repeat(MAX_JSON_BYTES + 1);
  const res = await callRoute(makeRequest(big));
  check(
    "oversized with missing content-length → 413 size error",
    res.status === 413 &&
      (res.json as { ok?: boolean; error?: string })?.error ===
        "حجم البيانات كبير جدًا.",
    describe(res)
  );
}

// 4. Request exceeding the limit with an incorrect (too small) content-length → 413.
{
  const big = "x".repeat(MAX_JSON_BYTES + 1);
  const res = await callRoute(makeRequest(big, { "content-length": "10" }));
  check(
    "oversized with incorrect content-length → 413 size error",
    res.status === 413 &&
      (res.json as { ok?: boolean; error?: string })?.error ===
        "حجم البيانات كبير جدًا.",
    describe(res)
  );
}

// 5. Invalid JSON → 400.
{
  const res = await callRoute(makeRequest("not-json"));
  check(
    "invalid JSON → 400 invalid-data error",
    res.status === 400 &&
      (res.json as { ok?: boolean; error?: string })?.error ===
        "البيانات المرسلة غير صالحة.",
    describe(res)
  );
}

// 6. Valid JSON but not an object → 400.
{
  const res = await callRoute(makeRequest(JSON.stringify([1, 2, 3])));
  check(
    "JSON array → 400 invalid-data error",
    res.status === 400 &&
      (res.json as { ok?: boolean; error?: string })?.error ===
        "البيانات المرسلة غير صالحة.",
    describe(res)
  );
}

// 7. Object failing draft validation → 400 with fieldErrors (validation preserved).
{
  const res = await callRoute(makeRequest(JSON.stringify({})));
  const json = res.json as { ok?: boolean; error?: string; fieldErrors?: unknown };
  check(
    "empty object → 400 with fieldErrors",
    res.status === 400 &&
      typeof json.fieldErrors === "object" &&
      json.fieldErrors !== null,
    describe(res)
  );
}

// 8. Body under the limit but failing draft validation (message too long) → 400 with fieldErrors.
{
  const payload = JSON.stringify({ message: "x".repeat(30000) });
  const res = await callRoute(makeRequest(payload));
  const json = res.json as { ok?: boolean; error?: string; fieldErrors?: unknown };
  check(
    "oversized message (but body under limit) → 400 with fieldErrors",
    res.status === 400 &&
      typeof json.fieldErrors === "object" &&
      json.fieldErrors !== null,
    describe(res)
  );
}

// 9. Chunked body delivered in tiny pieces, with multibyte characters
// split across chunk boundaries → still parsed correctly (honeypot ok).
{
  const payload = JSON.stringify({ website: "spam", note: "القعدة" });
  const bytes = Buffer.from(payload, "utf8");
  const stream = new ReadableStream({
    start(controller) {
      for (let i = 0; i < bytes.length; i += 1) {
        controller.enqueue(bytes.subarray(i, i + 1));
      }
      controller.close();
    },
  });
  const request = new Request(URL, {
    method: "POST",
    body: stream,
    duplex: "half",
  } as RequestInit);
  const res = await callRoute(request);
  check(
    "chunked body (1-byte chunks, multibyte split) → 200 ok:true",
    res.status === 200 && (res.json as { ok?: boolean })?.ok === true,
    describe(res)
  );
}

console.log(
  `\n=== ${passes} passed, ${failures} failed ===\n`
);
if (failures > 0) process.exitCode = 1;
