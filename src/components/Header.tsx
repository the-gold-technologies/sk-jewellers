"use client";

import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Search, Menu, X, ChevronDown, ArrowRight, MapPin } from "lucide-react";
import {
  CATEGORIES_DATA,
  PRODUCTS_DATA,
  SOCIAL_LINKS,
  getCategoryName,
  getSubProductsForCategory,
} from "@/data/jewelleryData";
import { isValidRates, todayInIndia, type MetalRates } from "@/lib/ratesShared";
import {
  parseSlnFeed,
  SLN_FEED_URL,
  SLN_MAX_BYTES,
  SLN_POLL_MS,
} from "@/lib/slnFeed";
import { STORE } from "@/app/contact/contactData";

// When SLN can't be read directly, use our /api/rates for a while instead,
// polled more gently, then try SLN again.
const FALLBACK_FOR_MS = 30 * 1000;
const FALLBACK_POLL_MS = 2 * 1000;

/** Read SLN's feed straight from the browser, exactly like SLN's own page. */
async function fetchSlnDirect(): Promise<MetalRates> {
  const res = await fetch(SLN_FEED_URL, {
    cache: "no-store",
    redirect: "error",
    credentials: "omit",
    referrerPolicy: "no-referrer",
    signal: AbortSignal.timeout(3_000),
  });
  if (!res.ok) throw new Error(`SLN responded ${res.status}`);
  const text = await res.text();
  if (text.length > SLN_MAX_BYTES) throw new Error("SLN feed too large");
  return parseSlnFeed(text);
}

async function fetchFallback(): Promise<unknown> {
  const r = await fetch("/api/rates", { cache: "no-store" });
  return r.ok ? r.json() : null;
}

const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const MEGA_COLLECTIONS = [
  { id: "All", slug: "", label: "All Collections" },
  { id: "Gold", slug: "gold", label: "Gold Jewellery (22K / 916)" },
  { id: "Silver", slug: "silver", label: "Sterling Silver (925)" },
  { id: "Electroplated", slug: "electroplated", label: "Electroplated Luxury" },
  { id: "Utensils", slug: "utensils", label: "Sacred Silver Utensils" },
  { id: "Idols", slug: "divine-idols", label: "Divine Temple Idols" },
  { id: "StudexPiercing", slug: "studex-piercing", label: "Studex® Piercing" },
  { id: "Gemstones", slug: "gemstones", label: "Gemstones" },
  {
    id: "HealingCrystals",
    slug: "healing-crystals",
    label: "Healing Crystals",
  },
  {
    id: "Bullion",
    slug: "gold-silver-bullion",
    label: "Gold & Silver Bullion",
  },
];

const SIGNATURE_COLLECTIONS = [
  {
    id: "muhurat-bridal",
    title: "Muhurat Bridal",
    category: "Gold",
    subProduct: "Necklaces",
    image: "/images/gold-choker.jpg",
  },
  {
    id: "devam-temple",
    title: "Devam Temple Silver",
    category: "Idols",
    subProduct: "Idols",
    image: "/images/silver-ganesha.jpg",
  },
  {
    id: "aura-solitaire",
    title: "Aura Diamond Solitaire",
    category: "Gold",
    subProduct: "Ring",
    image: "/images/rings-stack.jpg",
  },
  {
    id: "tarangini-payal",
    title: "Tarangini Silver Payal",
    category: "Silver",
    subProduct: "Anklet",
    image: "/images/silver-payal.jpg",
  },
  {
    id: "rajwada-kada",
    title: "Rajwada Antique Kadas",
    category: "Gold",
    subProduct: "Bangles",
    image: "/images/gold-kada.jpg",
  },
  {
    id: "amara-pendants",
    title: "Amara Fine Silver",
    category: "Silver",
    subProduct: "Earrings",
    image: "/images/silver-drops.jpg",
  },
];

const noopSubscribe = () => () => {};

const MOBILE_NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#categories", label: "Our Brands & Collections" },
  { href: "/#product-explorer", label: "All Jewellery" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Store Locator & Contact" },
];

/**
 * Brand lockup: emblem + "SK Jewellers" + "Sarju Prasad Kamlesh Chandra".
 * - "stacked": emblem above the text, centred (desktop centre column)
 * - "inline": emblem beside the text (mobile header / mobile menu)
 * - compact: fold the name away so only the emblem shows (desktop sticky
 *   header once the page is scrolled)
 */
const BrandLockup: React.FC<{
  variant: "stacked" | "inline";
  compact?: boolean;
}> = ({ variant, compact = false }) => {
  const stacked = variant === "stacked";
  return (
    <span
      className={`group flex ${
        stacked ? "flex-col items-center text-center" : "items-center gap-2.5"
      }`}
    >
      <Image
        src="/images/brand/sk-logo-emblem.png"
        alt=""
        width={112}
        height={112}
        loading="eager"
        className={`shrink-0 object-contain transition-all duration-300 group-hover:scale-105 ${
          stacked
            ? compact
              ? "w-16 h-16 xl:w-[76px] xl:h-[76px]"
              : "w-14 h-14 xl:w-16 xl:h-16"
            : "w-12 h-12 sm:w-14 sm:h-14"
        }`}
      />
      {/* Name + family line. The family line is sized/tracked so it runs the
          same width as "SK Jewellers", like the brand artwork. Collapses via
          a 0fr/1fr grid track so the fold animates smoothly. */}
      <span
        aria-hidden={compact}
        className={`grid transition-all duration-300 ease-out ${
          compact
            ? "grid-rows-[0fr] opacity-0"
            : `grid-rows-[1fr] opacity-100 ${stacked ? "mt-1" : ""}`
        }`}
      >
        <span className="flex flex-col items-stretch min-h-0 overflow-hidden pb-0.5">
          <span
            className={`whitespace-nowrap font-serif font-bold uppercase tracking-[0.04em] leading-[1.1] pb-[0.28em] -mb-[0.26em] bg-linear-to-b from-[#D4A63A] via-[#B8860B] to-[#8C6411] bg-clip-text text-transparent ${
              stacked
                ? "text-[21px] xl:text-[24px] text-center"
                : "text-[16px] sm:text-[19px]"
            }`}
          >
            SK Jewellers
          </span>
          <span
            className={`mt-1 whitespace-nowrap font-sans font-semibold uppercase text-black leading-none ${
              stacked
                ? "text-[8px] xl:text-[9px] tracking-[0.02em] text-center"
                : "text-[6.5px] sm:text-[7.5px] tracking-[0.01em]"
            }`}
          >
            <span className="text-[1.3em]">S</span>arju Prasad{" "}
            <span className="text-[1.3em]">K</span>amlesh Chandra
          </span>
        </span>
      </span>
    </span>
  );
};

interface HeaderProps {
  onSelectCategory?: (category: string, subProduct?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onSelectCategory }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [collectionsDropdownOpen, setCollectionsDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  // Live gold/silver rates (null while loading). See src/app/api/rates
  const [rates, setRates] = useState<MetalRates | null>(null);
  // Once the page is scrolled, the sticky header shows only the emblem
  const [scrolled, setScrolled] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<string>("Gold");
  const [hoveredSubProduct, setHoveredSubProduct] = useState<string>("All");
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const collectionsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleOpenShopMenu = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (collectionsTimeoutRef.current)
      clearTimeout(collectionsTimeoutRef.current);
    setCollectionsDropdownOpen(false);
    setShopDropdownOpen(true);
  };

  const handleCloseShopMenu = () => {
    timeoutRef.current = setTimeout(() => {
      setShopDropdownOpen(false);
    }, 180);
  };

  const handleOpenCollectionsMenu = () => {
    if (collectionsTimeoutRef.current)
      clearTimeout(collectionsTimeoutRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setShopDropdownOpen(false);
    setCollectionsDropdownOpen(true);
  };

  const handleCloseCollectionsMenu = () => {
    collectionsTimeoutRef.current = setTimeout(() => {
      setCollectionsDropdownOpen(false);
    }, 180);
  };

  // Portal target is only available after mount (avoids SSR mismatch)
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  // Lock page scroll + Escape-to-close while the mobile menu is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileMenuOpen]);

  // Live rates: read SLN's feed directly every 500 ms (same as SLN's own
  // page, so no delay vs. their site) while the tab is visible; paused in
  // background tabs, refreshed as soon as the user returns.
  // If SLN can't be reached directly, fall back to /api/rates for 30 s.
  useEffect(() => {
    let cancelled = false;
    let inFlight = false; // never stack requests on a slow network
    let fallbackUntil = 0;
    let lastFallbackAt = 0;
    const show = (data: unknown) => {
      // Only show data that passes the shape & range check
      if (!cancelled && isValidRates(data)) setRates(data);
    };
    const load = async () => {
      if (inFlight || document.visibilityState !== "visible") return;
      const now = Date.now();
      const useFallback = now < fallbackUntil;
      if (useFallback && now - lastFallbackAt < FALLBACK_POLL_MS) return;
      inFlight = true;
      try {
        if (!useFallback) {
          try {
            show(await fetchSlnDirect());
            return;
          } catch {
            fallbackUntil = Date.now() + FALLBACK_FOR_MS;
          }
        }
        lastFallbackAt = Date.now();
        show(await fetchFallback());
      } catch {
        // keep showing the last good rates
      } finally {
        inFlight = false;
      }
    };
    load();
    const id = setInterval(load, SLN_POLL_MS);
    document.addEventListener("visibilitychange", load);
    return () => {
      cancelled = true;
      clearInterval(id);
      document.removeEventListener("visibilitychange", load);
    };
  }, []);

  // Track scroll for the compact (emblem-only) sticky logo. Two thresholds
  // (hysteresis) so the header's own height change can't make it flicker.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled((prev) => (prev ? y > 8 : y > 48));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Close automatically if the viewport grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setMobileMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handleCategorySelect = (catId: string, subProduct?: string) => {
    setShopDropdownOpen(false);
    setCollectionsDropdownOpen(false);
    setMobileMenuOpen(false);

    if (catId !== "All" && (!subProduct || subProduct === "All")) {
      const matched = CATEGORIES_DATA.find((c) => c.id === catId);
      if (matched) {
        router.push(`/${matched.slug}`);
        return;
      }
    }

    if (onSelectCategory && pathname === "/") {
      onSelectCategory(catId, subProduct);
      const el = document.getElementById("product-explorer");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push("/#product-explorer");
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchOpen(false);
      if (pathname === "/") {
        const el = document.getElementById("product-explorer");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push("/#product-explorer");
      }
    }
  };

  const activeSubProductsList = useMemo(() => {
    if (hoveredCategory === "Gemstones") {
      return [
        { id: "All", label: "All Gemstones" },
        ...PRODUCTS_DATA.filter((p) => p.category === "Gemstones").map((p) => ({
          id: p.id,
          label: p.name,
        })),
      ];
    }
    return getSubProductsForCategory(hoveredCategory);
  }, [hoveredCategory]);

  // Preview spotlight product for dropdown
  // Only ever preview a product from the hovered category, so e.g. Silver →
  // Bangles never shows a gold kada. Falls back to the category's own image.
  const previewProduct = useMemo(() => {
    if (hoveredSubProduct && hoveredSubProduct !== "All") {
      const byId = PRODUCTS_DATA.find((p) => p.id === hoveredSubProduct);
      if (byId) return byId;
      if (hoveredCategory && hoveredCategory !== "All") {
        const exact = PRODUCTS_DATA.find(
          (p) =>
            p.category === hoveredCategory &&
            p.subProduct === hoveredSubProduct,
        );
        if (exact) return exact;
        const category = CATEGORIES_DATA.find((c) => c.id === hoveredCategory);
        if (category) {
          const label =
            getSubProductsForCategory(hoveredCategory).find(
              (s) => s.id === hoveredSubProduct,
            )?.label ?? category.name;
          return {
            image: category.image,
            name: label,
            shortName: label,
            category: category.id,
            subProduct: hoveredSubProduct,
          };
        }
      }
    }
    if (hoveredCategory && hoveredCategory !== "All") {
      const catMatch = PRODUCTS_DATA.find(
        (p) => p.category === hoveredCategory,
      );
      if (catMatch) return catMatch;
    }
    return PRODUCTS_DATA[0];
  }, [hoveredCategory, hoveredSubProduct]);

  // Utility items: shown in the beige strip on tablets, and inside the
  // header's top row on desktop (Kalyan-style)
  // Show prices only if IBJA has published them for today (India time);
  // otherwise (weekends, holidays, before the AM rate) show a dash.
  const ratesLive = !!rates && rates.published && rates.date === todayInIndia();
  const ratesNote = ratesLive
    ? `${rates?.source} ${rates?.session === "LIVE" ? "live" : rates?.session} rates, ${rates?.date}. Excluding GST & making charges`
    : "Gold & silver rates are shown on working days only";

  const goldRateInfo = (
    <div
      className="inline-flex items-center gap-2 text-[#8C6411] font-semibold whitespace-nowrap"
      title={ratesNote}
    >
      <span
        className={`w-2 h-2 shrink-0 rounded-full ${
          ratesLive ? "bg-emerald-600 animate-pulse" : "bg-stone-300"
        }`}
      />
      {rates === null ? (
        <span className="text-stone-400 font-medium">Loading rates…</span>
      ) : ratesLive ? (
        <span>
          24K {formatINR(rates.gold24k!)}/g
          <span className="mx-1.5 text-[#C59B27]/60">|</span>
          22K {formatINR(rates.gold22k!)}/g
          {rates.silverKg && (
            <>
              <span className="mx-1.5 text-[#C59B27]/60">|</span>
              Silver {formatINR(rates.silverKg)}/kg
            </>
          )}
        </span>
      ) : (
        <span>
          Gold — <span className="mx-1 text-[#C59B27]/60">|</span> Silver —
        </span>
      )}
    </div>
  );

  const storeAndSocials = (
    <div className="flex items-center gap-3">
      <a
        href={STORE.mapUrl}
        target="_blank"
        rel="noreferrer"
        title={`Open ${STORE.name} in Google Maps`}
        className="hover:text-[#9A1E2E] transition-colors uppercase tracking-wider flex items-center gap-1"
      >
        <MapPin className="w-3 h-3 text-[#9A1E2E]" />
        <span>Store Locator</span>
      </a>
      {/* Signature Kalyan-style Red Circular Social Icons */}
      <div className="flex items-center gap-1.5 ml-1">
        {/* Facebook */}
        <a
          href={SOCIAL_LINKS.facebook}
          target="_blank"
          rel="noreferrer"
          className="w-5 h-5 rounded-full bg-[#B81D24] hover:bg-[#8F141A] text-white flex items-center justify-center transition-colors shadow-2xs"
          title="Facebook"
        >
          <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24">
            <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H7v-3h3V9.5C10 6.57 11.76 5 14.42 5c1.27 0 2.6.23 2.6.23v2.85h-1.46c-1.45 0-1.9.9-1.9 1.83V12h3.2l-.51 3h-2.69v6.8c4.56-.93 8-4.96 8-9.8z" />
          </svg>
        </a>

        {/* WhatsApp */}
        <a
          href={SOCIAL_LINKS.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="w-5 h-5 rounded-full bg-[#B81D24] hover:bg-[#8F141A] text-white flex items-center justify-center transition-colors shadow-2xs"
          title="WhatsApp"
        >
          <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>

        {/* Instagram */}
        <a
          href={SOCIAL_LINKS.instagram}
          target="_blank"
          rel="noreferrer"
          className="w-5 h-5 rounded-full bg-[#B81D24] hover:bg-[#8F141A] text-white flex items-center justify-center transition-colors shadow-2xs"
          title="Instagram"
        >
          <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
        </a>
      </div>
    </div>
  );

  return (
    <div className="w-full bg-white border-b border-[#E8DAC2]/80 sticky top-0 z-50">
      {/* 1. TOP UTILITY BAR: mobile & tablet (mobile shows just the gold rate). On desktop these items live inside
          the header's top row instead (Kalyan Jewellers style). */}
      <div className="bg-[#FAF5EE] border-b border-[#E8DAC2]/60 py-1.5 sm:py-2 lg:hidden">
        <div className="max-w-7xl mx-auto px-3 sm:px-12 flex items-center justify-center sm:justify-between text-[10px] min-[380px]:text-[11px] font-medium tracking-wide text-stone-600">
          {goldRateInfo}
          <div className="hidden sm:block">{storeAndSocials}</div>
        </div>
      </div>

      {/* 2. MAIN HEADER (desktop: two-row sides with the logo spanning both
          rows in the centre, like Kalyan Jewellers) */}
      <header className="py-2.5 lg:pt-4 lg:pb-2.5 bg-white/98 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 relative flex lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-x-6 xl:gap-x-12 items-center justify-between">
          {/* LEFT: utility row + nav links */}
          <div
            className={`hidden lg:flex flex-col self-stretch justify-between py-1 transition-[gap] duration-300 ${scrolled ? "gap-5" : "gap-2"}`}
          >
            <div className="flex items-center text-[11px] font-medium tracking-wide">
              {goldRateInfo}
            </div>
            <nav className="flex items-center gap-5 xl:gap-11 text-[11px] xl:text-[13px] font-bold text-[#1C1814] tracking-[0.1em] xl:tracking-[0.14em] uppercase whitespace-nowrap">
              <a
                href="#categories"
                onClick={(e) => {
                  e.preventDefault();
                  handleCategorySelect("All");
                }}
                className="hover:text-[#9A1E2E] transition-colors py-2 shrink-0"
              >
                Our Brands
              </a>

              {/* Shop Online Mega Menu Trigger */}
              <div
                className="static"
                onMouseEnter={handleOpenShopMenu}
                onMouseLeave={handleCloseShopMenu}
              >
                <button
                  type="button"
                  onClick={() => handleCategorySelect("All")}
                  className={`flex items-center gap-1.5 transition-colors py-2 cursor-pointer font-bold uppercase tracking-[0.1em] xl:tracking-[0.14em] shrink-0 ${
                    shopDropdownOpen ? "text-[#9A1E2E]" : "hover:text-[#9A1E2E]"
                  }`}
                >
                  <span>All Jewellery</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-stone-400 transition-transform duration-200 ${
                      shopDropdownOpen ? "rotate-180 text-[#9A1E2E]" : ""
                    }`}
                  />
                </button>
              </div>

              {/* Collections Mega Menu Trigger */}
              <div
                className="static"
                onMouseEnter={handleOpenCollectionsMenu}
                onMouseLeave={handleCloseCollectionsMenu}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (pathname === "/") {
                      const el = document.getElementById("categories");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    } else {
                      router.push("/#categories");
                    }
                    setCollectionsDropdownOpen(false);
                  }}
                  className={`flex items-center gap-1.5 transition-colors py-2 cursor-pointer font-bold uppercase tracking-[0.1em] xl:tracking-[0.14em] shrink-0 ${
                    collectionsDropdownOpen
                      ? "text-[#9A1E2E]"
                      : "hover:text-[#9A1E2E]"
                  }`}
                >
                  <span>Collections</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-stone-400 transition-transform duration-200 ${
                      collectionsDropdownOpen ? "rotate-180 text-[#9A1E2E]" : ""
                    }`}
                  />
                </button>
              </div>
            </nav>
          </div>

          {/* CENTER BRAND LOGO: spans both rows of the header */}
          <div className="hidden lg:flex justify-center">
            <Link
              href="/"
              aria-label="SK Jewellers – Home"
              className="flex justify-center"
            >
              <BrandLockup variant="stacked" compact={scrolled} />
            </Link>
          </div>

          {/* MOBILE LOGO (Shown only on < lg) */}
          <div className="lg:hidden flex items-center">
            <Link href="/" aria-label="SK Jewellers – Home" className="flex">
              <BrandLockup variant="inline" />
            </Link>
          </div>

          {/* RIGHT: utility row (desktop) + nav links & icons */}
          <div
            className={`flex flex-col lg:self-stretch justify-between lg:py-1 lg:transition-[gap] lg:duration-300 ${scrolled ? "lg:gap-5" : "gap-2"}`}
          >
            <div className="hidden lg:flex items-center justify-end text-[11px] font-medium tracking-wide text-stone-600">
              {storeAndSocials}
            </div>
            <div className="flex items-center justify-end gap-4 lg:gap-5 xl:gap-11">
              <nav className="hidden lg:flex items-center gap-5 xl:gap-11 text-[11px] xl:text-[13px] font-bold text-[#1C1814] tracking-[0.1em] xl:tracking-[0.14em] uppercase whitespace-nowrap">
                <Link
                  href="/about"
                  className="hover:text-[#9A1E2E] transition-colors py-2 shrink-0"
                >
                  About Us
                </Link>

                <Link
                  href="/contact"
                  className="hover:text-[#9A1E2E] transition-colors py-2 shrink-0"
                >
                  Contact Us
                </Link>
              </nav>

              {/* Utility Actions Cluster: Search, Mobile Toggle */}
              <div className="flex items-center gap-3 sm:gap-4 pl-4 sm:pl-6 border-l border-stone-200 shrink-0">
                {/* Search Trigger */}
                <button
                  type="button"
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="p-1.5 text-stone-700 hover:text-[#9A1E2E] transition-colors cursor-pointer"
                  aria-label="Search"
                  title="Search Jewelry"
                >
                  <Search className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.8]" />
                </button>

                {/* Mobile Menu Toggle Button */}
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  className="lg:hidden p-1.5 text-stone-800 hover:text-[#9A1E2E] cursor-pointer"
                  aria-label="Open menu"
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-menu"
                >
                  <Menu className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>

          {/* 3. FULL-WIDTH MEGA MENU DROPDOWN (Matches exact same width and boundaries as navbar container) */}
          {shopDropdownOpen && (
            <div
              onMouseEnter={handleOpenShopMenu}
              onMouseLeave={handleCloseShopMenu}
              className="absolute top-full left-0 right-0 w-full pt-3 z-50 pointer-events-auto"
            >
              <div className="w-full bg-white/98 backdrop-blur-2xl border border-[#E8DAC2] rounded-2xl shadow-2xl p-6 sm:p-8 animate-in fade-in zoom-in-98 duration-150">
                <div className="grid grid-cols-12 gap-6 items-stretch">
                  {/* Column 1: Collections & Precious Metals (3 cols) */}
                  <div className="col-span-3 border-r border-stone-100 pr-5 relative min-h-[300px]">
                    <div className="absolute inset-0 pr-5 flex flex-col">
                      <h4 className="shrink-0 text-[11px] uppercase tracking-[0.25em] text-stone-400 font-serif font-semibold mb-3.5 pb-2 border-b border-stone-100 flex items-center justify-between">
                        <span>Collection</span>
                        <span className="text-[11px] text-[#C59B27] font-serif lowercase italic tracking-normal">
                          fine metal
                        </span>
                      </h4>
                      <ul className="flex-1 min-h-0 overflow-y-auto overscroll-contain no-scrollbar pb-6 space-y-1.5 [mask-image:linear-gradient(to_bottom,black_85%,transparent)]">
                        {MEGA_COLLECTIONS.map((cat) => {
                          const isActive = hoveredCategory === cat.id;
                          return (
                            <li key={cat.id}>
                              <button
                                type="button"
                                onMouseEnter={() => {
                                  setHoveredCategory(cat.id);
                                  setHoveredSubProduct("All");
                                }}
                                onClick={() =>
                                  handleCategorySelect(cat.id, "All")
                                }
                                className={`w-full text-left px-3.5 py-2 rounded-full text-xs transition-all flex items-center justify-between cursor-pointer ${
                                  isActive
                                    ? "bg-[#FAF5EE] text-[#9A1E2E] font-bold shadow-2xs"
                                    : "text-stone-700 hover:text-[#9A1E2E] hover:bg-stone-50 font-medium"
                                }`}
                              >
                                <span>{cat.label}</span>
                                <ArrowRight
                                  className={`w-3.5 h-3.5 transition-opacity ${
                                    isActive
                                      ? "opacity-100 text-[#9A1E2E]"
                                      : "opacity-0"
                                  }`}
                                />
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>

                  {/* Column 2: Jewellery Category Types (3 cols) */}
                  <div className="col-span-3 border-r border-stone-100 pr-5 relative min-h-[300px]">
                    <div className="absolute inset-0 pr-5 flex flex-col">
                      <h4 className="shrink-0 text-[14px] font-serif font-semibold text-[#8B1419] mb-3.5 pb-2 border-b border-stone-100 flex items-center justify-between">
                        <span>Jewellery Type</span>
                        <span className="text-[10px] text-stone-400 font-sans font-normal uppercase tracking-[0.2em]">
                          Catalogue
                        </span>
                      </h4>
                      <ul className="flex-1 min-h-0 overflow-y-auto overscroll-contain no-scrollbar pb-6 space-y-1 [mask-image:linear-gradient(to_bottom,black_85%,transparent)]">
                        {activeSubProductsList.map((sub) => {
                          const isActive = hoveredSubProduct === sub.id;
                          return (
                            <li key={sub.id}>
                              <button
                                type="button"
                                onMouseEnter={() =>
                                  setHoveredSubProduct(sub.id)
                                }
                                onClick={() =>
                                  handleCategorySelect(
                                    hoveredCategory || "All",
                                    sub.id.startsWith("gem-") ? "All" : sub.id,
                                  )
                                }
                                className={`w-full text-left px-3.5 py-1.5 rounded-full text-xs transition-all flex items-center justify-between cursor-pointer ${
                                  isActive
                                    ? "bg-[#FAF0F2] text-[#9A1E2E] font-bold shadow-2xs"
                                    : "text-stone-700 hover:text-[#9A1E2E] hover:bg-stone-50 font-medium"
                                }`}
                              >
                                <span>{sub.label}</span>
                                <ArrowRight
                                  className={`w-3.5 h-3.5 transition-opacity ${
                                    isActive
                                      ? "opacity-100 text-[#9A1E2E]"
                                      : "opacity-0"
                                  }`}
                                />
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>

                  {/* Column 3 (Right Side): Featured Creation & Little Luxuries On Sale Banner (6 cols) */}
                  <div className="col-span-6 flex flex-col justify-between pl-2">
                    <div>
                      {/* Featured Product Landscape Image Card */}
                      {previewProduct && (
                        <div
                          onClick={() =>
                            handleCategorySelect(
                              previewProduct.category,
                              previewProduct.subProduct,
                            )
                          }
                          className="relative w-full h-48 sm:h-52 rounded-2xl overflow-hidden border border-[#E8DAC2]/80 bg-[#FBF8F3] group/spotlight cursor-pointer shadow-xs hover:shadow-md transition-all duration-300"
                        >
                          <Image
                            src={previewProduct.image}
                            alt={previewProduct.name}
                            fill
                            sizes="(max-width: 1280px) 100vw, 600px"
                            className="object-cover group-hover/spotlight:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                          {/* Floating Pill on Bottom Left */}
                          <div className="absolute bottom-3 left-3 pointer-events-none">
                            <div className="bg-[#1C1814]/85 backdrop-blur-md px-3.5 py-1.5 rounded-xl text-white shadow-sm flex items-center gap-2.5 border border-white/10">
                              <span className="font-serif text-xs font-medium tracking-wide text-stone-100">
                                {previewProduct.shortName ||
                                  previewProduct.name}
                              </span>
                              <span className="text-[10px] uppercase tracking-wider text-[#E8C882] font-semibold shrink-0">
                                {getCategoryName(previewProduct.category)}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Little Luxuries On Sale Banner (Directly below image) */}
                    <div
                      onClick={() => handleCategorySelect("Gold")}
                      className="mt-3.5 bg-gradient-to-r from-[#28050B] via-[#3D0A13] to-[#28050B] rounded-2xl p-4 sm:p-5 text-white flex items-center justify-between shadow-sm cursor-pointer group/sale hover:brightness-105 transition-all"
                    >
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#C59B27] font-semibold">
                          Little Luxuries
                        </p>
                        <h6 className="font-serif text-xl sm:text-2xl tracking-[0.16em] text-white font-normal uppercase leading-tight mt-0.5">
                          On Sale
                        </h6>
                        <p className="text-xs text-[#F2DFBA]/90 font-light mt-1">
                          Up to{" "}
                          <strong className="text-white font-medium">
                            ₹25,000 Off
                          </strong>{" "}
                          On Making Charges
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCategorySelect("Gold");
                        }}
                        className="bg-[#8A1623] hover:bg-[#A81B2B] text-white text-[11px] font-bold tracking-[0.18em] uppercase px-6 py-2.5 rounded-full transition-colors shrink-0 shadow-sm border border-white/10 cursor-pointer"
                      >
                        Shop Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 4. FULL-WIDTH SIGNATURE COLLECTIONS DROPDOWN (Image-led grid) */}
          {collectionsDropdownOpen && (
            <div
              onMouseEnter={handleOpenCollectionsMenu}
              onMouseLeave={handleCloseCollectionsMenu}
              className="absolute top-full left-0 right-0 w-full pt-3 z-50 pointer-events-auto"
            >
              <div className="w-full bg-white/98 backdrop-blur-2xl border border-[#E8DAC2] rounded-2xl shadow-2xl p-6 sm:p-8 animate-in fade-in zoom-in-98 duration-150">
                <div className="flex items-center justify-between mb-5">
                  <h4 className="text-[11px] uppercase tracking-[0.25em] text-[#8C6411] font-bold">
                    Signature Collections
                  </h4>
                  <button
                    type="button"
                    onClick={() => handleCategorySelect("All", "All")}
                    className="text-[11px] uppercase tracking-[0.18em] font-semibold text-stone-500 hover:text-[#9A1E2E] flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>View All</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-3 xl:grid-cols-6 gap-4">
                  {SIGNATURE_COLLECTIONS.map((col) => (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() =>
                        handleCategorySelect(col.category, col.subProduct)
                      }
                      className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#E8DAC2]/80 bg-[#FAF8F5] group cursor-pointer shadow-xs hover:shadow-md transition-all duration-300"
                    >
                      <Image
                        src={col.image}
                        alt={col.title}
                        fill
                        sizes="(max-width: 1280px) 33vw, 220px"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent pointer-events-none" />
                      <span className="absolute bottom-3 left-3 right-3 text-left font-serif text-sm font-medium tracking-wide text-white leading-snug pointer-events-none">
                        {col.title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Search Slideout Bar */}
        {searchOpen && (
          <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-12 mt-3 pt-3 border-t border-stone-100 animate-in fade-in duration-150">
            <form
              onSubmit={handleSearchSubmit}
              className="relative flex items-center"
            >
              <Search className="absolute left-3.5 w-4 h-4 text-stone-400" />
              <input
                type="text"
                autoFocus
                placeholder="Search gold necklaces, diamond rings, puja silver thalis, temple idols..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-24 py-2.5 bg-stone-50 border border-[#E8DAC2] rounded-xl text-xs sm:text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:border-[#9A1E2E] focus:ring-1 focus:ring-[#9A1E2E]"
              />
              <button
                type="submit"
                className="absolute right-2 px-3 py-1 bg-[#9A1E2E] hover:bg-[#801420] text-white text-xs font-medium uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile Menu: full-screen drawer, portalled to <body> so the header's
          backdrop-blur doesn't trap the fixed positioning */}
      {mounted &&
        createPortal(
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            inert={!mobileMenuOpen}
            className={`lg:hidden fixed inset-0 z-100 ${
              mobileMenuOpen ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            {/* Backdrop */}
            <div
              onClick={() => setMobileMenuOpen(false)}
              className={`absolute inset-0 bg-[#1C1814]/40 backdrop-blur-sm transition-opacity duration-500 ${
                mobileMenuOpen ? "opacity-100" : "opacity-0"
              }`}
            />

            {/* Panel */}
            <div
              className={`absolute inset-0 flex flex-col bg-[#FFFDF9] shadow-2xl will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mobileMenuOpen ? "translate-x-0" : "translate-x-full"
              }`}
            >
              {/* Panel header */}
              <div className="shrink-0 flex items-center justify-between px-6 py-4 border-b border-[#E8DAC2]/70">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="SK Jewellers – Home"
                  className="flex"
                >
                  <BrandLockup variant="inline" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`p-2 -mr-2 rounded-full text-stone-800 hover:text-[#9A1E2E] hover:bg-[#FAF5EE] cursor-pointer transition-all duration-500 ${
                    mobileMenuOpen
                      ? "rotate-0 opacity-100"
                      : "-rotate-90 opacity-0"
                  }`}
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Scrollable body */}
              <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-6">
                <nav className="flex flex-col">
                  {MOBILE_NAV_LINKS.map((link, i) => {
                    const isActive =
                      link.href === "/"
                        ? pathname === "/"
                        : pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        style={{
                          transitionDelay: mobileMenuOpen
                            ? `${150 + i * 55}ms`
                            : "0ms",
                        }}
                        className={`group flex items-center justify-between py-3.5 border-b border-stone-100 font-serif text-lg tracking-wide transition-all duration-500 ease-out ${
                          mobileMenuOpen
                            ? "opacity-100 translate-x-0"
                            : "opacity-0 translate-x-6"
                        } ${
                          isActive
                            ? "text-[#9A1E2E]"
                            : "text-[#1C1814] hover:text-[#9A1E2E]"
                        }`}
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="w-4 h-4 text-stone-300 group-hover:text-[#9A1E2E] group-hover:translate-x-1 transition-all" />
                      </Link>
                    );
                  })}
                </nav>

                <div
                  style={{
                    transitionDelay: mobileMenuOpen
                      ? `${150 + MOBILE_NAV_LINKS.length * 55}ms`
                      : "0ms",
                  }}
                  className={`mt-8 transition-all duration-500 ease-out ${
                    mobileMenuOpen
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-3"
                  }`}
                >
                  <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#8C6411] mb-3">
                    Shop by Category
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES_DATA.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleCategorySelect(cat.id)}
                        className="text-xs bg-[#FAF5EE] border border-[#E8DAC2] px-3.5 py-1.5 rounded-full text-stone-700 hover:border-[#9A1E2E] hover:text-[#9A1E2E] transition-colors cursor-pointer"
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Panel footer */}
              <div
                className={`shrink-0 px-6 py-5 border-t border-[#E8DAC2]/70 bg-[#FAF5EE] transition-opacity duration-500 ${
                  mobileMenuOpen ? "opacity-100 delay-300" : "opacity-0"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#8C6411] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    <span title={ratesNote}>
                      22K Gold{" "}
                      {ratesLive ? `${formatINR(rates!.gold22k!)}/g` : "—"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={SOCIAL_LINKS.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] uppercase tracking-wider font-bold text-white bg-[#9A1E2E] hover:bg-[#801420] px-3.5 py-1.5 rounded-full transition-colors"
                    >
                      WhatsApp
                    </a>
                    <a
                      href={SOCIAL_LINKS.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] uppercase tracking-wider font-bold text-[#9A1E2E] border border-[#9A1E2E]/40 hover:bg-white px-3.5 py-1.5 rounded-full transition-colors"
                    >
                      Instagram
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};
