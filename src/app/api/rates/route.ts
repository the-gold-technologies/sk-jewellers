import { getIbjaRates } from "@/lib/ibjaRates";
import { noRates, todayInIndia } from "@/lib/ratesShared";
import { getSlnRates } from "@/lib/slnRates";

/**
 * GET /api/rates: today's gold & silver rates.
 * 1. SLN Bullion live feed (src/lib/slnRates.ts)
 * 2. if that fails: IBJA daily benchmark (src/lib/ibjaRates.ts)
 * 3. if both fail: "no rates" so the site shows a dash
 */
export async function GET() {
  try {
    return Response.json(await getSlnRates());
  } catch {
    try {
      return Response.json(await getIbjaRates());
    } catch {
      return Response.json(noRates(todayInIndia()));
    }
  }
}
