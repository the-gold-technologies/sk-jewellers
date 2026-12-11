/**
 * Hardened server-side fetch for third-party rate sources.
 *
 * - Fixed, hard-coded HTTPS URLs only (callers never pass user input), so the
 *   endpoint can't be abused to make our server call arbitrary hosts (SSRF).
 * - Redirects are refused: a compromised or misconfigured upstream can't
 *   bounce us somewhere else.
 * - Hard timeout, so a slow upstream can't tie up the server.
 * - The body is read with a size cap, so a huge response can't exhaust memory.
 */
export async function fetchTextSafely(
  url: string,
  { timeoutMs, maxBytes }: { timeoutMs: number; maxBytes: number },
): Promise<string> {
  if (!url.startsWith("https://"))
    throw new Error("Only HTTPS sources allowed");

  const res = await fetch(url, {
    redirect: "error",
    signal: AbortSignal.timeout(timeoutMs),
    headers: { "User-Agent": "Mozilla/5.0 (compatible; SKJewellersRates/1.0)" },
  });
  if (!res.ok) throw new Error(`Upstream responded ${res.status}`);

  const declared = Number(res.headers.get("content-length"));
  if (declared && declared > maxBytes) throw new Error("Upstream too large");
  if (!res.body) return "";

  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let received = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    received += value.byteLength;
    if (received > maxBytes) {
      await reader.cancel();
      throw new Error("Upstream too large");
    }
    chunks.push(value);
  }
  return new TextDecoder().decode(Buffer.concat(chunks));
}

/** A finite number within [min, max], else null. Guards against bad data. */
export function inRange(
  value: number | null | undefined,
  min: number,
  max: number,
): number | null {
  return typeof value === "number" &&
    Number.isFinite(value) &&
    value >= min &&
    value <= max
    ? value
    : null;
}
