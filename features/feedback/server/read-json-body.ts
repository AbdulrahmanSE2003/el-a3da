/**
 * قراءة JSON من body الطلب مع فرض حد الحجم على عدد البايتات الفعلي.
 *
 * يعتمد على عدد البايتات الفعلية في الـ body مش الـ content-length لأن
 * الـ header ممكن يكون مفقود (Transfer-Encoding: chunked) أو خاطئ.
 * البايوت يقرأ الـ body كstream ويتوقف فورًا لو تجاوز maxBytes —
 * ما بينمّج الأكتر من maxBytes + أقل chunk واحد.
 */

export class RequestBodyTooLargeError extends Error {
  constructor() {
    super("Request body exceeds the maximum allowed size.");
    this.name = "RequestBodyTooLargeError";
  }
}

export async function readJsonBody(
  request: Request,
  maxBytes: number
): Promise<unknown> {
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  if (request.body) {
    const reader = request.body.getReader();
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!value) continue;
        if (totalBytes + value.byteLength > maxBytes) {
          throw new RequestBodyTooLargeError();
        }
        totalBytes += value.byteLength;
        chunks.push(value);
      }
    } finally {
      try {
        await reader.releaseLock();
      } catch {
        // تجاهل — releaseLock ممكن يرفض لو الـ stream اتلغى.
      }
    }
  }

  const decoder = new TextDecoder();
  let text = "";
  for (const chunk of chunks) text += decoder.decode(chunk, { stream: true });
  text += decoder.decode();

  return JSON.parse(text);
}
