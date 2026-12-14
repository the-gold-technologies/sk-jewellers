import { cacheLife } from "next/cache";
import {
  isWeekendInIndia,
  noRates,
  todayInIndia,
  type MetalRates,
} from "./ratesShared";
import { fetchTextSafely } from "./safeFetch";
import { parseSlnFeed, SLN_FEED_URL, SLN_MAX_BYTES } from "./slnFeed";

/**
 * Server-side read of SLN Bullion's feed, for /api/rates.
 *
 * The header normally reads SLN directly in the browser (no delay); this is
 * only its fallback, e.g. when a visitor's network blocks SLN. Parsing lives
 * in ./slnFeed so both paths produce exactly the same numbers.
 */
async function fetchFromSln(): Promise<MetalRates> {
  const now = new Date();
  if (isWeekendInIndia(now)) return noRates(todayInIndia(now));

  const feed = await fetchTextSafely(SLN_FEED_URL, {
    timeoutMs: 8_000,
    maxBytes: SLN_MAX_BYTES,
  });
  return parseSlnFeed(feed, now);
}

/**
 * Cached for 1 second on the server: however many visitors fall back to
 * this route at once, SLN's feed is hit at most ~60 times a minute.
 * Errors are not cached.
 */
export async function getSlnRates(): Promise<MetalRates> {
  "use cache";
  cacheLife({ stale: 1, revalidate: 1, expire: 60 });
  return fetchFromSln();
}
