import {
  isWeekendInIndia,
  noRates,
  todayInIndia,
  RATE_LIMITS,
  type MetalRates,
} from "./ratesShared";

/**
 * SLN Bullion's live rate feed (https://slnbullion.in), shared by the browser
 * (which reads it directly, like SLN's own page) and the server (/api/rates,
 * the fallback). No Node-only code here.
 *
 * Plain text, one row per instrument, tab-separated,
 * columns = id, name, bid, ask, high, low, e.g.
 *   <tab>141<tab>India Gold<tab>126585<tab>126638<tab>0<tab>0
 *
 * We show the "COSTING" rows:
 *   - "India Gold"   : 24K (999), ₹ per 10 g, excluding GST
 *   - "India Silver" : silver 999, ₹ per kg, excluding GST
 * 22K is derived the standard way (24K × 0.916).
 *
 * This is SLN's own feed, not a published API: it can change or block us
 * without notice, so callers fall back to /api/rates (then IBJA) on failure.
 */
export const SLN_FEED_URL =
  "https://bcast.slnbullion.com/VOTSBroadcastStreaming/Services/xml/GetLiveRateByTemplateID/sln";

/** SLN's own page polls the feed every 500 ms; we match it. */
export const SLN_POLL_MS = 500;

/** The feed is ~1 KB; anything over 64 KB is not the feed. */
export const SLN_MAX_BYTES = 64 * 1024;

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

/** Rounded price if finite and within [min, max], else null. */
function checked(v: number | null, min: number, max: number): number | null {
  if (v === null || !Number.isFinite(v)) return null;
  const n = Math.round(v);
  return n >= min && n <= max ? n : null;
}

/**
 * Turn the raw feed text into rates. Throws when there is no trustworthy
 * gold price, so the caller can fall back to another source.
 */
export function parseSlnFeed(feed: string, now = new Date()): MetalRates {
  const date = todayInIndia(now);

  // Markets are shut on weekends: show a dash rather than Friday's last tick.
  if (isWeekendInIndia(now)) return noRates(date);

  const { goldPerGram: g, silverPerKg: s } = RATE_LIMITS;
  const indiaGold10g = readAsk(feed, "India Gold");
  const gold24k = checked(
    indiaGold10g === null ? null : indiaGold10g / 10,
    g.min,
    g.max,
  );
  if (gold24k === null) throw new Error("SLN feed: gold rate missing/invalid");

  return {
    date,
    published: true,
    source: "SLN Bullion",
    session: "LIVE",
    gold24k,
    gold22k: Math.round(gold24k * 0.916),
    silverKg: checked(readAsk(feed, "India Silver"), s.min, s.max),
  };
}
