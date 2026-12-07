import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  PenTool,
  Gem,
  HeartHandshake,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Us | SK Jewellers",
  description:
    "Established in 2022, SK Jewellers (Sarju Prasad Kamlesh Chandra) brings together generations of jewellery heritage and a contemporary approach to design.",
};

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

/** Jaali (lattice) motif: diamond grid with a dot at each crossing, as an SVG data URI */
const jaali = (color: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'><g fill='none' stroke='${color}' stroke-width='0.8'><path d='M32 0 64 32 32 64 0 32Z'/><path d='M32 14 50 32 32 50 14 32Z'/></g><g fill='${color}'><circle cx='32' cy='0' r='1.6'/><circle cx='32' cy='64' r='1.6'/><circle cx='0' cy='32' r='1.6'/><circle cx='64' cy='32' r='1.6'/><circle cx='32' cy='32' r='2'/></g></svg>`,
  )}`;
const JAALI_PATTERN = jaali('#E5C378');
const JAALI_PATTERN_DARK = jaali('#9E7518');

const HERO_STATS = [
  { value: "6", label: "Decades of family legacy" },
  { value: "2", label: "Jewellery families" },
  { value: "2022", label: "Year established" },
];

const PROMISES = [
  {
    icon: ShieldCheck,
    title: "Certified Purity",
    text: "BIS hallmarked gold and certified silver, so every piece is exactly what it promises to be.",
  },
  {
    icon: PenTool,
    title: "Architect-Led Design",
    text: "Two architects bring proportion, balance and an eye for detail to every collection.",
  },
  {
    icon: Gem,
    title: "Bespoke Creations",
    text: "From a family heirloom reimagined to a piece made just for you, crafted to your story.",
  },
  {
    icon: HeartHandshake,
    title: "Lasting Relationships",
    text: "Personal guidance and honest advice, before and long after you take your jewellery home.",
  },
];

const LEGACY_TIMELINE = [
  {
    when: "Nearly six decades ago",
    place: "Prayagraj",
    text: "Shri Sarju Prasad Kesarwani establishes the family’s jewellery legacy.",
  },
  {
    when: "A second family of jewellers",
    place: "Mumbai",
    text: "Shri Annraj Mehta’s Neelkamal Jewellers, where Chandrakala grew up among fine jewellery.",
  },
  {
    when: "Established 2022",
    place: "SK Jewellers",
    text: "Chandrakala and Abhinav Kesarwani bring both legacies together under one name.",
  },
];

interface Founder {
  name: string;
  firstName: string;
  initials: string;
  role: string;
  bio: string[];
  /** Drop the client portrait into /public/about/ and set the path here, e.g. '/about/chandrakala.jpg' */
  photo?: string;
}

const FOUNDERS: Founder[] = [
  {
    name: "Mrs Chandrakala Kesarwani",
    firstName: "Chandrakala",
    initials: "CK",
    role: "Creative Direction & Design",
    bio: [
      "Born and raised in Mumbai, Chandrakala grew up surrounded by the world of jewellery. Her father, Shri Annraj Mehta, runs Neelkamal Jewellers in Mumbai, where she developed an early understanding of jewellery design, showroom management and customer expectations.",
      "A trained architect with a natural eye for detail, she brings together traditional jewellery sensibilities and contemporary design thinking, leading the creative and production vision at SK Jewellers.",
    ],
  },
  {
    name: "Mr Abhinav Kesarwani",
    firstName: "Abhinav",
    initials: "AK",
    role: "Business & Customer Relations",
    bio: [
      "Abhinav carries forward a jewellery legacy that dates back nearly six decades, established by his grandfather, Shri Sarju Prasad Kesarwani, in Prayagraj.",
      "A graduate in architecture with over 23 years of experience in the service industry, he brings together design sensibility, business understanding and a strong focus on customer relationships. At SK Jewellers, he leads sales, business operations and accounts.",
    ],
  },
];

// TODO: swap placeholder photos for real product photography where marked.
const OUR_WORLD = [
  {
    title: "Silver Jewellery & Silverware",
    detail: "Silver jewellery and silverware",
    image: "/images/category-silver.jpg",
    href: "/silver",
  },
  {
    title: "Gold Jewellery",
    detail: "Rings, chains, earrings and tops",
    image: "/images/category-gold.jpg",
    href: "/gold",
  },
  {
    title: "Coins & Bullion",
    detail: "Gold and silver coins and bullion",
    image: "/images/gold-chowki.jpg", // TODO: placeholder, replace with coin/bar photo
    href: "/gold-silver-bullion",
  },
  {
    title: "Idols & Luxury Gifting",
    detail: "Idols and electroplated luxury gifting",
    image: "/images/category-idols.jpg",
    href: "/divine-idols",
  },
  {
    title: "Customised Designer Jewellery",
    detail: "Bespoke creations in gold and silver",
    image: "/images/rings-stack.jpg",
    href: "#contact-footer",
  },
  {
    title: "Studex® Piercing",
    detail: "Safe, hygienic ear piercing",
    image: "/images/electro-hoop-earrings.jpg", // TODO: placeholder
    href: "/studex-piercing",
  },
  {
    title: "Gemstones",
    detail: "Precious and semi-precious stones",
    image: "/images/electro-emerald-ring.jpg", // TODO: placeholder
    href: "/gemstones",
  },
  {
    title: "Healing Crystals",
    detail: "Natural crystals and crystal décor",
    image: "/images/silver-solitaire-ring.jpg", // TODO: placeholder
    href: "/healing-crystals",
  },
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`h-px w-8 ${light ? "bg-[#E5C378]/70" : "bg-[#C59B27]"}`}
      />
      <span
        className={`text-[11px] uppercase font-semibold tracking-[0.3em] ${
          light ? "text-[#E5C378]" : "text-[#9E7518]"
        }`}
      >
        {children}
      </span>
    </div>
  );
}

function FounderPortrait({ founder }: { founder: Founder }) {
  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      {/* Offset gold outline for depth */}
      <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full rounded-b-2xl border border-[#C59B27]/50" />
      <div className="relative aspect-[4/5] rounded-t-full rounded-b-2xl overflow-hidden border-4 border-white shadow-xl bg-[#F3EADB]">
        {founder.photo ? (
          <Image
            src={founder.photo}
            alt={`Portrait of ${founder.name}`}
            fill
            sizes="(max-width: 1024px) 80vw, 340px"
            className="object-cover"
          />
        ) : (
          // Monogram shown until the client supplies a portrait
          <div
            role="img"
            aria-label={founder.name}
            className="absolute inset-0 bg-[#F3EADB] flex flex-col items-center justify-center"
          >
            <div className="absolute inset-3 rounded-t-full rounded-b-xl border border-[#C59B27]/35" />
            <span className="font-serif text-7xl text-[#9E7518] tracking-[0.08em]">
              {founder.initials}
            </span>
            <span className="mt-4 h-px w-10 bg-[#C59B27]/60" />
            <span className="mt-4 text-[10px] uppercase tracking-[0.35em] text-[#8C6411]">
              Founder
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function AboutPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF5EE] text-[#1C1917] selection:bg-[#C59B27]/20 selection:text-[#8C6411]">
      <Header />

      {/* 1. HERO: split banner, same language as the homepage hero */}
      <section className="relative w-full overflow-hidden bg-[#F3EADB]">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[560px]">
          <div className="relative h-72 sm:h-96 lg:h-auto lg:order-2">
            <Image
              src="/images/gold-choker.jpg"
              alt="Handcrafted gold necklace on silk"
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#F3EADB] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#F3EADB] lg:via-[#F3EADB]/10 lg:to-transparent" />
          </div>

          <div className="relative flex items-center px-6 sm:px-12 lg:pl-[max(3rem,calc((100vw_-_80rem)/2_+_3rem))] lg:pr-16 py-14 lg:py-20">
            <div className="max-w-xl">
              <Eyebrow>Sarju Prasad Kamlesh Chandra Jewellers</Eyebrow>

              <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-[52px] font-normal text-[#1C1814] leading-[1.08] tracking-tight">
                <span className="whitespace-nowrap">Where Heritage Meets</span>
                <br />
                <span className="italic text-[#9E7518]">
                  the Art of Design.
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-lg font-light leading-relaxed text-stone-600">
                Some legacies are inherited. Others are thoughtfully reimagined.
                At SK Jewellers, we bring both together.
              </p>

              <dl className="mt-10 grid grid-cols-3 max-w-lg border-t border-[#C59B27]/30 pt-6">
                {HERO_STATS.map((stat, i) => (
                  <div
                    key={stat.label}
                    className={
                      i > 0
                        ? "pl-5 sm:pl-7 border-l border-[#C59B27]/30"
                        : "pr-5 sm:pr-7"
                    }
                  >
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="font-serif text-3xl sm:text-4xl text-[#1C1814] leading-none">
                      {stat.value}
                    </dd>
                    <dd className="mt-2 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-stone-500 leading-snug">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
        <div className="h-[3px] w-full bg-gold-gradient" />
      </section>

      {/* 2. OUR STORY: arch photo + narrative + legacy timeline */}
      <section className="py-20 sm:py-28 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-center">
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md">
                <div className="relative h-[440px] sm:h-[500px] w-full rounded-t-full rounded-b-3xl overflow-hidden shadow-2xl border-4 border-white bg-stone-100">
                  {/* TODO: replace with a photo of the SK Jewellers showroom */}
                  <Image
                    src="/images/heart-pendant.jpg"
                    alt="Fine gold jewellery at SK Jewellers"
                    fill
                    sizes="(max-width: 1024px) 90vw, 450px"
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -right-2 sm:-right-8 bg-white text-center px-7 py-5 rounded-2xl shadow-xl border border-[#C59B27]/40">
                  <span className="block text-[10px] uppercase tracking-[0.3em] text-[#9E7518]">
                    Established
                  </span>
                  <span className="block font-serif text-4xl text-[#1C1814] mt-1">
                    2022
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Eyebrow>Our Story</Eyebrow>
              <h2 className="mt-5 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1C1814] leading-tight tracking-tight">
                Rooted in Legacy.
                <br />
                <span className="italic text-[#9E7518]">
                  Inspired by Design.
                </span>
              </h2>

              <div className="mt-7 space-y-5 text-stone-600 text-base leading-relaxed font-light max-w-2xl">
                <p>
                  Established in 2022, SK Jewellers (Sarju Prasad Kamlesh
                  Chandra) brings together generations of jewellery heritage and
                  a contemporary approach to design.
                </p>
                <p>
                  Founded by Chandrakala and Abhinav Kesarwani, our journey is
                  shaped by two families with deep roots in the jewellery trade
                  and two architects with a shared appreciation for aesthetics,
                  craftsmanship and detail.
                </p>
                <p>
                  What began as a shared vision has grown into a jewellery
                  destination where traditional values and modern sensibilities
                  come together.
                </p>
              </div>

              <ol className="relative mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 pl-8 sm:pl-0">
                {/* Connecting line: vertical on mobile, horizontal on desktop */}
                <span
                  aria-hidden
                  className="absolute left-[7px] top-2 bottom-2 w-px bg-[#C59B27]/35 sm:left-0 sm:right-0 sm:top-[7px] sm:bottom-auto sm:h-px sm:w-auto"
                />
                {LEGACY_TIMELINE.map((step, i) => {
                  const isLast = i === LEGACY_TIMELINE.length - 1;
                  return (
                    <li key={step.place} className="relative sm:pt-9">
                      <span
                        aria-hidden
                        className={`absolute -left-8 top-0.5 sm:left-0 sm:top-0 w-[15px] h-[15px] rounded-full border-2 ${
                          isLast
                            ? "bg-[#C59B27] border-[#C59B27] ring-4 ring-[#C59B27]/20"
                            : "bg-[#FAF7F2] border-[#C59B27]"
                        }`}
                      />
                      <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#9E7518]">
                        {step.when}
                      </p>
                      <p className="mt-1.5 font-serif text-xl text-[#1C1814]">
                        {step.place}
                      </p>
                      <p className="mt-2 text-sm text-stone-500 leading-relaxed">
                        {step.text}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MEET THE FOUNDERS: alternating editorial rows */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="text-center max-w-3xl mx-auto">
            <div className="flex justify-center">
              <Eyebrow>Meet the Founders</Eyebrow>
            </div>
            <h2 className="mt-5 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1C1814] leading-tight tracking-tight">
              Two creative minds. Two distinctive journeys.{" "}
              <span className="italic text-[#9E7518]">One shared vision.</span>
            </h2>
          </div>

          <div className="mt-16 sm:mt-24 space-y-24 sm:space-y-32">
            {FOUNDERS.map((founder, index) => {
              const reversed = index % 2 === 1;
              return (
                <article
                  key={founder.name}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center"
                >
                  <div
                    className={`lg:col-span-5 ${reversed ? "lg:order-2" : ""}`}
                  >
                    <FounderPortrait founder={founder} />
                  </div>

                  <div
                    className={`lg:col-span-7 ${reversed ? "lg:order-1" : ""}`}
                  >
                    <span className="font-serif text-6xl leading-none text-[#C59B27]/25">
                      0{index + 1}
                    </span>
                    <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#1C1814] tracking-tight">
                      {founder.name}
                    </h3>
                    <p className="mt-3 text-[11px] uppercase tracking-[0.28em] font-semibold text-[#9A1E2E]">
                      {founder.role}
                    </p>
                    <div className="mt-6 h-px w-16 bg-[#C59B27]/60" />
                    <div className="mt-6 space-y-5 text-stone-600 text-base leading-relaxed font-light max-w-2xl">
                      {founder.bio.map((para) => (
                        <p key={para.slice(0, 24)}>{para}</p>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. OUR PROMISE: what every customer can expect */}
      <section className="relative py-20 sm:py-28 overflow-hidden bg-[radial-gradient(ellipse_90%_80%_at_50%_0%,#26332C_0%,#1A221D_45%,#121714_100%)]">
        {/* Gold jaali lattice, fading out toward the edges */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.09] [mask-image:radial-gradient(ellipse_70%_65%_at_50%_45%,black,transparent)]"
          style={{ backgroundImage: `url("${JAALI_PATTERN}")`, backgroundSize: '64px 64px' }}
        />
        {/* Soft gold glows */}
        <div
          aria-hidden
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[820px] h-[420px] rounded-full bg-[#C59B27]/15 blur-[110px]"
        />
        <div
          aria-hidden
          className="absolute -bottom-48 -right-32 w-[520px] h-[420px] rounded-full bg-[#E5C378]/[0.07] blur-[100px]"
        />
        {/* Gold hairlines framing the band */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C59B27]/60 to-transparent" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#C59B27]/60 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-12">
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex justify-center">
              <Eyebrow light>Our Promise</Eyebrow>
            </div>
            <h2 className="mt-5 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-tight tracking-tight">
              What you can expect{" "}
              <span className="italic text-[#E5C378]">from us.</span>
            </h2>
          </div>

          <ul className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {PROMISES.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                className="group relative rounded-2xl p-8 lg:p-9 bg-white/[0.035] backdrop-blur-sm border border-white/10 hover:border-[#C59B27]/50 hover:bg-white/[0.06] hover:-translate-y-1 transition-all duration-300"
              >
                <span
                  aria-hidden
                  className="absolute top-6 right-7 font-serif text-sm text-[#E5C378]/35"
                >
                  0{i + 1}
                </span>
                <span className="w-12 h-12 rounded-full bg-gradient-to-br from-[#E5C378]/20 to-transparent border border-[#E5C378]/40 flex items-center justify-center text-[#E5C378] group-hover:bg-[#C59B27] group-hover:border-[#C59B27] group-hover:text-[#141915] transition-colors">
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </span>
                <h3 className="mt-6 font-serif text-xl text-white">{title}</h3>
                <span className="mt-3 block h-px w-8 bg-[#C59B27]/60 transition-all duration-500 group-hover:w-14" />
                <p className="mt-3 text-sm text-stone-300/80 leading-relaxed">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. THE ART OF CRAFTSMANSHIP: photo tiles of everything we offer */}
      <section className="py-20 sm:py-28 bg-[#FAF5EE] border-y border-[#E8DAC2]">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <Eyebrow>The Art of Craftsmanship</Eyebrow>
              <h2 className="mt-5 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1C1814] leading-tight tracking-tight">
                Our world of jewellery
                <br />
                <span className="italic text-[#9E7518]">and gifting.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-stone-600 text-base leading-relaxed font-light">
              At SK Jewellers, every collection reflects our appreciation for
              fine detailing, thoughtful design and quality.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {OUR_WORLD.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#16120E]"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <span className="absolute top-3 right-3 sm:top-4 sm:right-4 w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:bg-[#C59B27] group-hover:border-[#C59B27] transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                  <h3 className="font-serif text-lg sm:text-2xl font-normal text-white leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] sm:text-xs text-white/70 leading-snug">
                    {item.detail}
                  </p>
                  <span className="mt-3 block h-px w-8 bg-[#C59B27] transition-all duration-500 group-hover:w-16" />
                </div>
              </Link>
            ))}
          </div>

          <blockquote className="mt-16 sm:mt-20 max-w-3xl mx-auto text-center">
            <span
              aria-hidden
              className="block font-serif text-6xl leading-none text-[#C59B27]/50"
            >
              &ldquo;
            </span>
            <p className="-mt-2 font-serif italic text-2xl sm:text-3xl text-[#1C1814] leading-snug">
              Whether it is a timeless everyday piece, a meaningful gift or a
              bespoke creation, we believe every piece should have a character
              of its own.
            </p>
          </blockquote>
        </div>
      </section>

      {/* 6. TRUST CTA: light champagne card, arched photo + copy (no dark backdrop) */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6 sm:px-12">
          <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#FBF6EC_0%,#F5EBDA_55%,#EFE0C4_100%)] border border-[#C59B27]/25 shadow-[0_30px_80px_-40px_rgba(158,117,24,0.45)]">
            {/* Inset gold frame */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-3 sm:inset-4 rounded-[1.6rem] border border-[#C59B27]/30"
            />
            {/* Faint jaali in the corner */}
            <div
              aria-hidden
              className="absolute -top-10 -right-10 w-80 h-80 opacity-[0.14] [mask-image:radial-gradient(circle_at_top_right,black,transparent_70%)]"
              style={{
                backgroundImage: `url("${JAALI_PATTERN_DARK}")`,
                backgroundSize: "48px 48px",
              }}
            />

            <div className="relative grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center p-8 sm:p-12 lg:p-16">
              <div className="md:col-span-5">
                <div className="relative mx-auto max-w-[300px]">
                  <div className="absolute inset-0 -translate-x-3 translate-y-3 rounded-t-full rounded-b-2xl border border-[#C59B27]/50" />
                  <div className="relative aspect-[4/5] rounded-t-full rounded-b-2xl overflow-hidden border-4 border-white shadow-xl">
                    <Image
                      src="/images/pendant-gift.jpg"
                      alt="Fine jewellery presented in a gift box"
                      fill
                      sizes="(max-width: 768px) 80vw, 300px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="md:col-span-7 text-center md:text-left">
                <div className="flex justify-center md:justify-start">
                  <Eyebrow>Our Commitment</Eyebrow>
                </div>
                <h2 className="mt-5 font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal text-[#1C1814] leading-[1.12] tracking-tight">
                  More Than Jewellery.
                  <br />
                  <span className="italic text-[#9E7518]">
                    A Relationship Built on Trust.
                  </span>
                </h2>
                <div className="mt-6 space-y-4 text-stone-600 text-base leading-relaxed font-light max-w-xl mx-auto md:mx-0">
                  <p>
                    For us, jewellery is deeply personal. It celebrates milestones,
                    expresses individuality and becomes part of memories that last.
                  </p>
                  <p>
                    At SK Jewellers, we look forward to making every experience as
                    special as the pieces you take home.
                  </p>
                </div>
                <p className="mt-6 font-serif italic text-lg text-[#1C1814]">
                  Discover our collections. Experience the SK Jewellers difference.
                </p>
                <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-3">
                  <Link
                    href="/#product-explorer"
                    className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#9A1E2E] hover:bg-[#7F1825] text-white text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase shadow-md hover:shadow-lg transition-all"
                  >
                    <span>Explore Collections</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <a
                    href="#contact-footer"
                    className="inline-flex items-center px-7 py-3.5 rounded-full border border-[#9E7518]/50 hover:border-[#9E7518] hover:bg-white/70 text-[#1C1814] text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase transition-all"
                  >
                    Visit Our Store
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
