import Image from "next/image";
import { Eyebrow } from "./AboutShared";

const HERO_STATS = [
  { value: "6", label: "Decades of Legacy" },
  { value: "2", label: "Jewellery Families" },
  { value: "2022", label: "Established" },
];

export function AboutHero() {
  return (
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
              <span className="italic text-[#9E7518]">the Art of Design.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg font-light leading-relaxed text-stone-600">
              Some legacies are inherited, while others are thoughtfully
              reimagined. At SK Jewellers, we bring both together—uniting six
              decades of family trust from Prayagraj and Mumbai with
              architect-led design, timeless craftsmanship, and enduring purity.
            </p>

            <dl className="mt-9 flex flex-wrap items-start gap-y-5 border-t border-[#C59B27]/30 pt-6">
              {HERO_STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  className={
                    i > 0
                      ? "pl-6 sm:pl-8 border-l border-[#C59B27]/30 pr-6 sm:pr-8 last:pr-0"
                      : "pr-6 sm:pr-8"
                  }
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-serif text-3xl sm:text-4xl text-[#1C1814] leading-none">
                    {stat.value}
                  </dd>
                  <dd className="mt-2 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-stone-500 leading-none whitespace-nowrap">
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
  );
}
