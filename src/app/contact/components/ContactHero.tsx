import Image from "next/image";
import { Phone, Mail, Clock } from "lucide-react";
import { CONTACT } from "../contactData";

export function ContactHero() {
  return (
    <section
      aria-labelledby="contact-hero-heading"
      className="relative isolate w-full overflow-hidden bg-[#F3EADB]"
    >
      <Image
        src="/images/contact-hero-atelier.jpg"
        alt=""
        aria-hidden
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      {/* Solid warm champagne on the left for crisp text, feathering cleanly into the un-tinted photo on the right */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-r from-[#F3EADB] from-35% via-[#F3EADB]/80 via-48% to-transparent to-68%"
      />

      <div className="mx-auto flex min-h-[600px] sm:min-h-[620px] lg:min-h-[560px] max-w-7xl flex-col justify-center px-6 sm:px-12 py-16 sm:py-20">
        <div className="max-w-2xl">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-[#9E7518]" />
            <span className="text-[11px] uppercase font-semibold tracking-[0.3em] text-[#9E7518]">
              Contact Us
            </span>
          </div>

          <h1
            id="contact-hero-heading"
            className="mt-6 font-serif font-normal text-4xl sm:text-5xl lg:text-6xl leading-[1.1] tracking-tight text-[#1C1814] text-balance"
          >
            We&rsquo;d love to{" "}
            <span className="italic text-[#9E7518]">hear from you.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg font-light leading-relaxed text-stone-700">
            Whether you&rsquo;re looking for the perfect piece, planning a
            bespoke creation or simply have a question, our team is here to
            help.
          </p>
        </div>

        {/* Quick contact strip */}
        <ul className="mt-12 grid w-full grid-cols-1 md:grid-cols-3 gap-px overflow-hidden border border-[#C59B27]/35 bg-[#C59B27]/25 shadow-xs">
          <li className="bg-[#FAF5EE]/92 backdrop-blur-sm">
            <a
              href={CONTACT.phoneHref}
              className="flex h-full items-center justify-center md:justify-start gap-3 px-6 py-4 text-[#1C1814] hover:bg-white/80 transition-colors"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#9E7518]" />
              <span className="text-sm whitespace-nowrap">
                {CONTACT.phoneDisplay}
              </span>
            </a>
          </li>
          <li className="bg-[#FAF5EE]/92 backdrop-blur-sm">
            <a
              href={`mailto:${CONTACT.email}`}
              className="flex h-full items-center justify-center md:justify-start gap-3 px-6 py-4 text-[#1C1814] hover:bg-white/80 transition-colors"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#9E7518]" />
              <span className="text-sm whitespace-nowrap">{CONTACT.email}</span>
            </a>
          </li>
          <li className="bg-[#FAF5EE]/92 backdrop-blur-sm flex items-center justify-center md:justify-start gap-3 px-6 py-4 text-[#1C1814]">
            <Clock className="h-4 w-4 shrink-0 text-[#9E7518]" />
            <span className="text-sm sm:whitespace-nowrap">
              {CONTACT.hours}
            </span>
          </li>
        </ul>
      </div>
      <div className="h-[3px] w-full bg-gold-gradient" />
    </section>
  );
}
