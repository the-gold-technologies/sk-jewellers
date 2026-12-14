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
 * Their site loads prices from two plain-text feeds: one row per
 * instrument, tab-separated, columns = id, name, bid, ask, high, low, e.g.
 *   <tab>141<tab>India Gold<tab>126585<tab>126638<tab>0<tab>0
 *
 * 1. "sln" feed (their main rate table):
 *    - "India Gold"   : 24K (999), ₹ per 10 g, excluding GST
 *    - "India Silver" : silver 999, ₹ per kg, excluding GST
 * 2. "slnmjdma" feed (their header box, "MJDTA RATE"): the Chennai jewellers'
 *    association board rate that shops quote to customers:
 *    - "GOLD"   : 22K, ₹ per gram
 *    - "SILVER" : silver, ₹ per gram
 *
 * 24K comes from feed 1 (MJDTA has no 24K row); 22K and silver come from
 * feed 2 so they match what SLN shows. If feed 2 fails, 22K falls back to
 * 24K × 0.916 and silver to feed 1's bullion price.
 *
 * These are SLN's own feeds, not a published API: they can change or block
 * us without notice, so the route falls back to IBJA when feed 1 fails.
 */
const FEED_BASE =
  "https://bcast.slnbullion.com/VOTSBroadcastStreaming/Services/xml/GetLiveRateByTemplateID/";
const SLN_FEED_URL = FEED_BASE + "sln";
const MJDTA_FEED_URL = FEED_BASE + "slnmjdma";

const FETCH_OPTS = { timeoutMs: 8_000, maxBytes: 64 * 1024 } as const;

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

async function fetchFromSln(): Promise<MetalRates> {
  const now = new Date();
  const date = todayInIndia(now);

  // Markets are shut on weekends: show a dash rather than Friday's last tick.
  if (isWeekendInIndia(now)) return noRates(date);

  // The feeds are ~1 KB; anything over 64 KB is not the feed.
  const [main, mjdta] = await Promise.allSettled([
    fetchTextSafely(SLN_FEED_URL, FETCH_OPTS),
    fetchTextSafely(MJDTA_FEED_URL, FETCH_OPTS),
  ]);
  // No main feed: fail, so the route falls back to IBJA.
  if (main.status === "rejected") throw main.reason;
  const feed = main.value;
  const board = mjdta.status === "fulfilled" ? mjdta.value : "";

  const { goldPerGram, silverPerKg } = RATE_LIMITS;
  const gold999Per10g = readAsk(feed, "India Gold");
  const gold24k = inRange(
    gold999Per10g === null ? null : Math.round(gold999Per10g / 10),
    goldPerGram.min,
    goldPerGram.max,
  );
  // No trustworthy gold price: fail, so the route falls back to IBJA.
  if (gold24k === null) throw new Error("SLN feed: gold rate missing/invalid");

  // 22K: MJDTA board rate (₹/g). Must be below 24K, or it isn't 22K.
  const board22k = inRange(
    readAsk(board, "GOLD"),
    goldPerGram.min,
    goldPerGram.max,
  );
  const gold22k =
    board22k !== null && board22k < gold24k
      ? Math.round(board22k)
      : Math.round(gold24k * 0.916);

  // Silver: MJDTA board rate (₹/g → ₹/kg), else bullion ₹/kg.
  const boardSilverPerG = readAsk(board, "SILVER");
  const bullionSilver = readAsk(feed, "India Silver");
  const silverKg =
    inRange(
      boardSilverPerG === null ? null : Math.round(boardSilverPerG * 1000),
      silverPerKg.min,
      silverPerKg.max,
    ) ??
    inRange(
      bullionSilver === null ? null : Math.round(bullionSilver),
      silverPerKg.min,
      silverPerKg.max,
    );

  return {
    date,
    published: true,
    source: "SLN Bullion",
    session: "LIVE",
    gold24k,
    gold22k,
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
