import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "./AboutShared";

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

export function CraftsmanshipWorld() {
  return (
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
            At SK Jewellers, every collection reflects our appreciation for fine
            detailing, thoughtful design and quality.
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
            bespoke creation, we believe every piece should have a character of
            its own.
          </p>
        </blockquote>
      </div>
    </section>
  );
}
