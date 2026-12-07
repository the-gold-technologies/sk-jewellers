import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CommitmentCta() {
  return (
    <section
      aria-labelledby="commitment-heading"
      className="relative isolate w-full overflow-hidden"
    >
      {/* ── Background: full-bleed jewellery photo ── */}
      <Image
        src="/images/about-trust-craft.jpg"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        className="-z-20 object-cover object-center scale-105"
      />

      {/* Plum wash + vignette: jewellery stays visible at the edges, text stays readable in the centre */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[#2A1630]/65" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,rgba(26,13,31,0.35)_0%,rgba(26,13,31,0)_60%,rgba(26,13,31,0.6)_100%)]"
      />
      {/* Soft gold hairlines top & bottom to separate from neighbouring sections */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#D9BE85]/50 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-[#D9BE85]/50 to-transparent"
      />

      {/* ── Content ── */}
      <div className="mx-auto flex min-h-[520px] sm:min-h-[600px] lg:min-h-[680px] max-w-4xl flex-col items-center justify-center px-6 sm:px-10 py-20 sm:py-24 lg:py-28 text-center">
        <span
          aria-hidden
          className="font-serif text-5xl sm:text-6xl leading-none text-[#D9BE85] h-8 sm:h-10"
        >
          &ldquo;
        </span>

        <h2
          id="commitment-heading"
          className="mt-6 font-serif font-normal text-[34px] sm:text-5xl lg:text-6xl leading-[1.15] tracking-tight text-[#FAF5EE] text-balance"
        >
          More than jewellery,{" "}
          <span className="italic text-[#D9BE85]">
            a relationship built on trust.
          </span>
        </h2>

        <p className="mt-6 text-[10px] sm:text-[11px] uppercase tracking-[0.35em] text-[#D9BE85]/80">
          Our Commitment · SK Jewellers
        </p>

        <div aria-hidden className="mt-8 flex items-center gap-3">
          <span className="h-px w-12 bg-[#D9BE85]/40" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#D9BE85]/80" />
          <span className="h-px w-12 bg-[#D9BE85]/40" />
        </div>

        <p className="mt-8 max-w-xl text-[15px] sm:text-base font-light leading-relaxed text-[#EFE3F0]/85 text-pretty">
          For us, jewellery is deeply personal. It celebrates milestones,
          expresses individuality and becomes part of memories that last.
        </p>

        <div className="mt-10 flex w-full max-w-xs flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:justify-center">
          <Link
            href="/#product-explorer"
            className="group inline-flex items-center justify-center gap-2.5 bg-[#9A1E2E] px-8 py-4 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-md transition-all hover:bg-[#7F1825] hover:shadow-lg"
          >
            <span>Explore Collections</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href="#contact-footer"
            className="inline-flex items-center justify-center border border-[#D9BE85]/60 px-8 py-4 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF5EE] backdrop-blur-[2px] transition-all hover:border-[#D9BE85] hover:bg-white/10"
          >
            Visit Our Store
          </a>
        </div>
      </div>
    </section>
  );
}
