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
  const raw = match[1].replace(/,/g, "");
  return /^\d+(\.\d+)?$/.test(raw) ? Number(raw) : null;
}

async function fetchFromIbjaWebsite(): Promise<MetalRates> {
  const now = new Date();
  const date = todayInIndia(now);
  const empty = noRates(date);

  // IBJA does not publish on weekends: don't trust whatever the page shows.
  if (isWeekendInIndia(now)) return empty;

  // The page is ~160 KB; cap at 2 MB.
  const html = await fetchTextSafely(IBJA_URL, {
    timeoutMs: 10_000,
    maxBytes: 2 * 1024 * 1024,
  });

  // Today's table only carries values once IBJA has published for the day.
  if (!html.includes('id="TodayRatesTableDataYes"')) return empty;

  // Prefer the PM rate once it is out, otherwise the AM rate.
  const { goldPerGram, silverPerKg } = RATE_LIMITS;
  for (const session of ["PM", "AM"] as const) {
    const per10g = (id: string) => {
      const v = readSpan(html, id);
      return v === null ? null : Math.round(v / 10);
    };
    const gold24k = inRange(
      per10g(`lblGold999_${session}`),
      goldPerGram.min,
      goldPerGram.max,
    );
    const gold22k = inRange(
      per10g(`lblGold916_${session}`),
      goldPerGram.min,
      goldPerGram.max,
    );
    if (gold24k !== null && gold22k !== null) {
      return {
        date,
        published: true,
        source: "IBJA",
        session,
        gold24k,
        gold22k,
        silverKg: inRange(
          readSpan(html, `lblSilver999_${session}`),
          silverPerKg.min,
          silverPerKg.max,
        ),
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
