/** Shared between the server (rate fetching) and the browser (header display). */

export type MetalRates = {
  /** IST date (dd/mm/yyyy) on which these rates were read */
  date: string;
  /** false on weekends, or when no source has rates for today */
  published: boolean;
  /** Where the numbers come from */
  source: "SLN Bullion" | "IBJA" | null;
  /** LIVE for SLN's streaming rate; AM / PM for IBJA's daily benchmark */
  session: "LIVE" | "AM" | "PM" | null;
  /** ₹ per gram, 24K (999) */
  gold24k: number | null;
  /** ₹ per gram, 22K (916) */
  gold22k: number | null;
  /** ₹ per kg, silver 999 */
  silverKg: number | null;
};

/** Today's date in India as dd/mm/yyyy. */
export function todayInIndia(now = new Date()): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(now);
}

export function isWeekendInIndia(now = new Date()): boolean {
  const day = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
  }).format(now);
  return day === "Sat" || day === "Sun";
}

/** "No rates today" for the given date: the site shows a dash. */
export function noRates(date: string): MetalRates {
  return {
    date,
    published: false,
    source: null,
    session: null,
    gold24k: null,
    gold22k: null,
    silverKg: null,
  };
}
