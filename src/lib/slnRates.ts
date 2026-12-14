import { cacheLife } from "next/cache";
import {
  isWeekendInIndia,
  noRates,
  todayInIndia,
  RATE_LIMITS,
  type MetalRates,
} from "./ratesShared";
import { fetchTextSafely, inRange } from "./safeFetch";

/**
 * Live rates from SLN Bullion (https://slnbullion.in).
 *
 * Their site's main rate table loads from the plain-text feed below: one row
 * per instrument, tab-separated, columns = id, name, bid, ask, high, low, e.g.
 *   <tab>141<tab>India Gold<tab>126585<tab>126638<tab>0<tab>0
 *
 * We show the "COSTING" rows of that table (live, updating every tick):
 *   - "India Gold"   : 24K (999), ₹ per 10 g, excluding GST
 *   - "India Silver" : silver 999, ₹ per kg, excluding GST
 * 22K is derived the standard way (24K × 0.916).
 *
 * This is SLN's own feed, not a published API: it can change or block us
 * without notice, so the route falls back to IBJA when it fails.
 */
const SLN_FEED_URL =
  "https://bcast.slnbullion.com/VOTSBroadcastStreaming/Services/xml/GetLiveRateByTemplateID/sln";

/** Ask (selling) price for a named row, or null if missing / not a number. */
function readAsk(feed: string, name: string): number | null {
  for (const line of feed.split(/\r?\n/)) {
    const cols = line.split("\t").map((c) => c.trim());
    const i = cols.indexOf(name);
    if (i === -1) continue;
    // strict: plain digits with an optional decimal part, nothing else
    const raw = cols[i + 2] ?? "";
    return /^\d+(\.\d+)?$/.test(raw) ? Number(raw) : null;
  }
  return null;
}

/** Round and range-check a price; null if missing or implausible. */
const checked = (v: number | null, min: number, max: number) =>
  inRange(v === null ? null : Math.round(v), min, max);

async function fetchFromSln(): Promise<MetalRates> {
  const now = new Date();
  const date = todayInIndia(now);

  // Markets are shut on weekends: show a dash rather than Friday's last tick.
  if (isWeekendInIndia(now)) return noRates(date);

  // The feed is ~1 KB; anything over 64 KB is not the feed.
  const feed = await fetchTextSafely(SLN_FEED_URL, {
    timeoutMs: 8_000,
    maxBytes: 64 * 1024,
  });

  const { goldPerGram: g, silverPerKg: s } = RATE_LIMITS;

  const indiaGold10g = readAsk(feed, "India Gold");
  const gold24k = checked(
    indiaGold10g === null ? null : indiaGold10g / 10,
    g.min,
    g.max,
  );
  // No trustworthy gold price: fail, so the route falls back to IBJA.
  if (gold24k === null) throw new Error("SLN feed: gold rate missing/invalid");

  const silverKg = checked(readAsk(feed, "India Silver"), s.min, s.max);

  return {
    date,
    published: true,
    source: "SLN Bullion",
    session: "LIVE",
    gold24k,
    gold22k: Math.round(gold24k * 0.916),
    silverKg,
  };
}

/**
 * Cached for 2 seconds on the server, matching the header's 2 s refresh:
 * however many visitors are online, SLN's feed is hit at most ~30 times a
 * minute. Errors are not cached.
 */
export async function getSlnRates(): Promise<MetalRates> {
  "use cache";
  cacheLife({ stale: 2, revalidate: 2, expire: 60 });
  return fetchFromSln();
}
