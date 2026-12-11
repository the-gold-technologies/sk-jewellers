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

/**
 * Plausible ranges. Anything outside is treated as bad data and never shown
 * (e.g. a feed format change, or a value off by a factor of 10).
 * Gold 24K ~₹12,700/g and silver ~₹1.5 lakh/kg as of Dec 2026.
 */
export const RATE_LIMITS = {
  goldPerGram: { min: 2_000, max: 60_000 },
  silverPerKg: { min: 20_000, max: 800_000 },
} as const;

const SOURCES = ["SLN Bullion", "IBJA", null] as const;
const SESSIONS = ["LIVE", "AM", "PM", null] as const;

const okNumber = (v: unknown, min: number, max: number) =>
  v === null ||
  (typeof v === "number" && Number.isFinite(v) && v >= min && v <= max);

/** Runtime shape check, used by the browser before showing any response. */
export function isValidRates(data: unknown): data is MetalRates {
  if (!data || typeof data !== "object") return false;
  const r = data as Record<string, unknown>;
  const { goldPerGram: g, silverPerKg: s } = RATE_LIMITS;
  return (
    typeof r.date === "string" &&
    /^\d{2}\/\d{2}\/\d{4}$/.test(r.date) &&
    typeof r.published === "boolean" &&
    (SOURCES as readonly unknown[]).includes(r.source) &&
    (SESSIONS as readonly unknown[]).includes(r.session) &&
    okNumber(r.gold24k, g.min, g.max) &&
    okNumber(r.gold22k, g.min, g.max) &&
    okNumber(r.silverKg, s.min, s.max) &&
    // a "published" result must carry both gold prices
    (!r.published || (r.gold24k !== null && r.gold22k !== null))
  );
}
