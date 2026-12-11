import { cacheLife } from "next/cache";
import {
  isWeekendInIndia,
  noRates,
  todayInIndia,
  type MetalRates,
} from "./ratesShared";

/**
 * IBJA (India Bullion and Jewellers Association) benchmark rates.
 *
 * IBJA publishes AM and PM rates on working days only: never on Saturdays,
 * Sundays or gazetted holidays. On those days we report `published: false`
 * and the site shows a dash instead of a price.
 *
 * Source: the public rates table on https://ibjarates.com. IBJA asks
 * businesses that use its rates for pricing to subscribe to its official API
 * (https://www.indiagoldratesapi.com). When that subscription is in place,
 * swap `fetchFromIbjaWebsite` for an API call; the returned shape stays the same.
 */

const IBJA_URL = "https://ibjarates.com/";

/** Reads a number from `<span id="...">12345</span>`; null if blank/missing. */
function readSpan(html: string, id: string): number | null {
  const match = html.match(new RegExp(`id="${id}"[^>]*>\\s*([\\d,.]*)\\s*<`));
  if (!match || !match[1]) return null;
  const value = Number(match[1].replace(/,/g, ""));
  return Number.isFinite(value) && value > 0 ? value : null;
}

async function fetchFromIbjaWebsite(): Promise<MetalRates> {
  const now = new Date();
  const date = todayInIndia(now);
  const empty = noRates(date);

  // IBJA does not publish on weekends: don't trust whatever the page shows.
  if (isWeekendInIndia(now)) return empty;

  const res = await fetch(IBJA_URL, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; SKJewellersRates/1.0)" },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`IBJA responded ${res.status}`);
  const html = await res.text();

  // Today's table only carries values once IBJA has published for the day.
  if (!html.includes('id="TodayRatesTableDataYes"')) return empty;

  // Prefer the PM rate once it is out, otherwise the AM rate.
  for (const session of ["PM", "AM"] as const) {
    const gold999 = readSpan(html, `lblGold999_${session}`); // ₹ per 10 g
    const gold916 = readSpan(html, `lblGold916_${session}`); // ₹ per 10 g
    const silver999 = readSpan(html, `lblSilver999_${session}`); // ₹ per kg
    if (gold999 && gold916) {
      return {
        date,
        published: true,
        source: "IBJA",
        session,
        gold24k: Math.round(gold999 / 10),
        gold22k: Math.round(gold916 / 10),
        silverKg: silver999,
      };
    }
  }
  return empty;
}

/**
 * Cached for 15 minutes on the server so we hit IBJA at most ~4 times an
 * hour, whatever the traffic. Errors are not cached: the next request retries.
 */
export async function getIbjaRates(): Promise<MetalRates> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 900, expire: 3600 });
  return fetchFromIbjaWebsite();
}
