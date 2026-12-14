import { getIbjaRates } from "@/lib/ibjaRates";
import { noRates, todayInIndia, type MetalRates } from "@/lib/ratesShared";
import { getSlnRates } from "@/lib/slnRates";

/**
 * GET /api/rates: today's gold & silver rates.
 * The header reads SLN directly in the browser; it only calls this route when
 * that fails (e.g. a network that blocks SLN).
 * 1. SLN Bullion live feed (src/lib/slnRates.ts)
 * 2. if that fails: IBJA daily benchmark (src/lib/ibjaRates.ts)
 * 3. if both fail: "no rates" so the site shows a dash
 *
 * Security notes:
 * - Takes no input (no query, body, cookies): nothing a caller sends can
 *   change what the server fetches. Only GET is exported, so every other
 *   method gets 405 automatically.
 * - Upstream results are cached on the server for a few seconds, and this
 *   response may be cached by a CDN for 1 s: a flood of requests is served
 *   from cache and never multiplies calls to SLN / IBJA.
 * - Errors never leak details: callers only ever see the rates shape.
 */
const HEADERS = {
  "Cache-Control": "public, max-age=0, s-maxage=1, stale-while-revalidate=1",
  "X-Robots-Tag": "noindex",
};

const respond = (data: MetalRates) => Response.json(data, { headers: HEADERS });

export async function GET() {
  try {
    return respond(await getSlnRates());
  } catch {
    try {
      return respond(await getIbjaRates());
    } catch {
      return respond(noRates(todayInIndia()));
    }
  }
}
