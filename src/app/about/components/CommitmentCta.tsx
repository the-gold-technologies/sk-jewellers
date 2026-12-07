import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow, JAALI_PATTERN_DARK } from "./AboutShared";

export function CommitmentCta() {
  return (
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
                  For us, jewellery is deeply personal. It celebrates
                  milestones, expresses individuality and becomes part of
                  memories that last.
                </p>
                <p>
                  At SK Jewellers, we look forward to making every experience as
                  special as the pieces you take home.
                </p>
              </div>
              <p className="mt-6 font-serif italic text-lg text-[#1C1814]">
                Discover our collections. Experience the SK Jewellers
                difference.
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
  );
}
