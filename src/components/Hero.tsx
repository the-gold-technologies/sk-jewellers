"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  onExploreClick: () => void;
  onCategoryClick: (category: string) => void;
}

interface HeroBanner {
  id: string;
  image: string;
  alt: string;
  kicker: string;
  title: string;
  highlight: string;
  subtitle: string;
  cta: string;
  category?: string;
  tone: "light" | "dark";
  /** Tint behind the copy, sampled from the photo's left edge (mid-height) */
  panel: string;
  objectPosition: string;
}

const HERO_BANNERS: HeroBanner[] = [
  {
    id: "made-for-you",
    image: "/images/heart-pendant.jpg",
    alt: "Pave diamond heart pendant on a gold chain",
    kicker: "Timeless Beauty,",
    title: "Made Just",
    highlight: "For You",
    subtitle:
      "BIS hallmarked gold and sterling silver, handcrafted for every precious moment.",
    cta: "Shop Collection",
    tone: "light",
    panel: "#C4AE93",
    objectPosition: "object-center",
  },
  {
    id: "muhurat-bridal",
    image: "/images/gold-jhumkas.jpg",
    alt: "Temple gold jhumkas on maroon silk",
    kicker: "The Muhurat Bridal Edit",
    title: "Gold for",
    highlight: "Every Vow",
    subtitle: "Up to 25% off on making charges across 22K bridal sets.",
    cta: "Explore Bridal",
    category: "Gold",
    tone: "dark",
    panel: "#4A1B1C",
    objectPosition: "object-center",
  },
  {
    id: "devam-temple",
    image: "/images/silver-ganesha.jpg",
    alt: "Pure silver Ganesha idol",
    kicker: "Devam Temple Silver",
    title: "Divinity in",
    highlight: "Pure Silver",
    subtitle:
      "Sacred idols and puja essentials, crafted to be passed down for generations.",
    cta: "Shop Idols",
    category: "Idols",
    tone: "light",
    panel: "#E2D8C6",
    objectPosition: "object-center",
  },
  {
    id: "sterling-everyday",
    image: "/images/silver-solitaire-ring.jpg",
    alt: "Sterling silver ring with pink stone halo",
    kicker: "Sterling Silver 925",
    title: "Everyday",
    highlight: "Elegance",
    subtitle:
      "Lightweight chains, studs and payals made to be worn every single day.",
    cta: "Shop Silver",
    category: "Silver",
    tone: "light",
    panel: "#EAEBE7",
    objectPosition: "object-center",
  },
  {
    id: "little-luxuries",
    image: "/images/electro-emerald-ring.jpg",
    alt: "Emerald statement cocktail ring",
    kicker: "Little Luxuries",
    title: "Statement",
    highlight: "Sparkle",
    subtitle:
      "Electroplated designer pieces that bring the glamour without the price.",
    cta: "Discover Now",
    category: "Electroplated",
    tone: "light",
    panel: "#D8CFC6",
    objectPosition: "object-[40%_center]",
  },
];

const AUTOPLAY_MS = 5500;

export const Hero: React.FC<HeroProps> = ({
  onExploreClick,
  onCategoryClick,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const total = HERO_BANNERS.length;

  const goTo = useCallback(
    (index: number) => setActiveIndex((index + total) % total),
    [total],
  );
  const next = useCallback(
    () => setActiveIndex((i) => (i + 1) % total),
    [total],
  );
  const prev = useCallback(
    () => setActiveIndex((i) => (i - 1 + total) % total),
    [total],
  );

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(next, AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [activeIndex, isPaused, next]);

  const handleBannerClick = (banner: HeroBanner) => {
    if (banner.category) onCategoryClick(banner.category);
    else onExploreClick();
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 50) (delta < 0 ? next : prev)();
    touchStartX.current = null;
  };

  return (
    <section
      id="hero"
      aria-roledescription="carousel"
      aria-label="Featured collections"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
      onTouchEnd={handleTouchEnd}
      className="relative"
    >
      <div className="relative w-full h-[600px] sm:h-[620px] lg:h-[560px] overflow-hidden">
        {HERO_BANNERS.map((banner, index) => {
          const isActive = index === activeIndex;
          const isDark = banner.tone === "dark";
          const Heading = index === 0 ? "h1" : "h2";
          return (
            <div
              key={banner.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${total}`}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* Backdrop = a heavily blurred copy of the same photo, so the colours behind the
                  copy match the photo's own edge exactly (top-to-bottom), not a single flat hex. */}
              <div
                aria-hidden
                className="absolute inset-0 overflow-hidden"
                style={{ backgroundColor: banner.panel }}
              >
                <Image
                  src={banner.image}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className={`object-cover ${banner.objectPosition} blur-3xl scale-125 saturate-[0.9]`}
                />
              </div>

              {/* Panel tint: solid behind the text for legibility, dissolving into the blurred photo */}
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(to_top,var(--panel)_0%,var(--panel)_38%,color-mix(in_srgb,var(--panel)_65%,transparent)_52%,transparent_72%)] lg:bg-[linear-gradient(to_right,var(--panel)_0%,var(--panel)_30%,color-mix(in_srgb,var(--panel)_75%,transparent)_42%,color-mix(in_srgb,var(--panel)_30%,transparent)_54%,transparent_66%)]"
                style={{ "--panel": banner.panel } as React.CSSProperties}
              />

              {/* Sharp photo beside the copy (above on mobile) with a long, eased feather */}
              <div className="absolute inset-x-0 top-0 h-[52%] lg:h-full lg:left-[38%] [mask-image:linear-gradient(to_top,transparent_0%,rgba(0,0,0,0.25)_10%,rgba(0,0,0,0.7)_22%,black_36%)] lg:[mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.2)_8%,rgba(0,0,0,0.6)_18%,rgba(0,0,0,0.9)_28%,black_36%)]">
                <Image
                  src={banner.image}
                  alt={banner.alt}
                  fill
                  preload={index === 0}
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className={`object-cover ${banner.objectPosition} [filter:contrast(1.06)_saturate(1.12)_brightness(1.02)] transition-transform duration-[6000ms] ease-out ${
                    isActive ? "scale-105" : "scale-100"
                  }`}
                />
              </div>

              {/* Colour grade: warm golden key light over the photo + soft vignette for depth */}
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none mix-blend-soft-light bg-[radial-gradient(ellipse_55%_70%_at_50%_30%,rgba(255,226,170,0.55),transparent_70%)] lg:bg-[radial-gradient(ellipse_45%_75%_at_70%_45%,rgba(255,226,170,0.55),transparent_70%)]"
              />
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_120%_100%_at_50%_45%,transparent_55%,rgba(20,12,4,0.22)_100%)]"
              />

              {/* Banner copy */}
              <div className="relative h-full max-w-7xl mx-auto flex items-end lg:items-center px-6 sm:px-12 pb-14 lg:pb-0">
                <div
                  className={`max-w-[22rem] text-center lg:text-left mx-auto lg:mx-0 transition-all duration-700 delay-150 ${
                    isActive
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4"
                  }`}
                >
                  <p
                    className={`flex items-center justify-center lg:justify-start gap-2.5 font-serif italic text-base sm:text-lg tracking-wide ${
                      isDark ? "text-[#E8C882]" : "text-[#7A5A12]"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`h-px w-6 ${isDark ? "bg-[#E8C882]/70" : "bg-[#9E7518]/60"}`}
                    />
                    {banner.kicker}
                  </p>
                  <Heading
                    className={`font-serif text-[34px] sm:text-[42px] lg:text-5xl font-normal tracking-tight leading-[1.08] mt-2.5 ${
                      isDark ? "text-white" : "text-[#1C1814]"
                    }`}
                  >
                    {banner.title}
                    <br />
                    <span
                      className={`font-semibold ${isDark ? "text-[#F3D79A]" : "text-[#2A1F12]"}`}
                    >
                      {banner.highlight}
                    </span>
                  </Heading>
                  <p
                    className={`text-[13px] sm:text-sm font-light leading-relaxed mt-3.5 ${
                      isDark ? "text-[#F2DFBA]/85" : "text-stone-700"
                    }`}
                  >
                    {banner.subtitle}
                  </p>
                  <button
                    type="button"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => handleBannerClick(banner)}
                    className={`group mt-5 inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-[13px] font-medium tracking-wide shadow-sm hover:shadow-md transition-all cursor-pointer ${
                      isDark
                        ? "bg-[#C59B27] hover:bg-[#D4AB3A] text-[#28050B]"
                        : "bg-[#1C1814] hover:bg-[#9E7518] text-white"
                    }`}
                  >
                    <span>{banner.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* Pagination dots */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-black/20 backdrop-blur-sm px-3 py-2 rounded-full">
          {HERO_BANNERS.map((banner, index) => (
            <button
              key={banner.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Go to banner ${index + 1}`}
              aria-current={index === activeIndex}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                index === activeIndex
                  ? "w-6 bg-white"
                  : "w-1.5 bg-white/55 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
