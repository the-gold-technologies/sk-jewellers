import { cacheLife } from "next/cache";
import {
  isWeekendInIndia,
  noRates,
  todayInIndia,
  type MetalRates,
} from "./ratesShared";

/**
 * Live rates from SLN Bullion (https://slnbullion.in).
 *
 * Their site loads prices from the plain-text feed below: one row per
 * instrument, tab-separated, e.g.
 *   <tab>141<tab>India Gold<tab>126585<tab>126638<tab>0<tab>0
 * columns = id, name, bid, ask, high, low.
 *   - "India Gold"   : 24K (999), ₹ per 10 g, excluding GST
 *   - "India Silver" : silver 999, ₹ per kg, excluding GST
 * The feed has no 22K row, so 22K is derived the standard way (24K × 0.916).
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
    const ask = Number(cols[i + 2]);
    return Number.isFinite(ask) && ask > 0 ? ask : null;
  }
  return null;
}

async function fetchFromSln(): Promise<MetalRates> {
  const now = new Date();
  const date = todayInIndia(now);

  // Markets are shut on weekends: show a dash rather than Friday's last tick.
  if (isWeekendInIndia(now)) return noRates(date);

  const res = await fetch(SLN_FEED_URL, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; SKJewellersRates/1.0)" },
    signal: AbortSignal.timeout(8_000),
  });
  if (!res.ok) throw new Error(`SLN feed responded ${res.status}`);
  const feed = await res.text();

  const gold999Per10g = readAsk(feed, "India Gold");
  const silverPerKg = readAsk(feed, "India Silver");
  // Sanity check so a format change can't put nonsense on the site
  if (!gold999Per10g || gold999Per10g < 10_000 || gold999Per10g > 10_000_000) {
    throw new Error("SLN feed: India Gold row missing or invalid");
  }

  const gold24k = Math.round(gold999Per10g / 10);
  return {
    date,
    published: true,
    source: "SLN Bullion",
    session: "LIVE",
    gold24k,
    gold22k: Math.round(gold24k * 0.916),
    silverKg: silverPerKg,
  };
}

/**
 * Cached for 5 seconds on the server, matching the header's 5 s refresh:
 * however many visitors are online, SLN's feed is hit at most ~12 times a
 * minute. Errors are not cached.
 */
export async function getSlnRates(): Promise<MetalRates> {
  "use cache";
  cacheLife({ stale: 5, revalidate: 5, expire: 60 });
  return fetchFromSln();
}
