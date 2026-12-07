import { MapPin, Navigation, Clock } from "lucide-react";
import { Eyebrow } from "../../about/components/AboutShared";
import { CONTACT, STORE } from "../contactData";

export function StoreMap() {
  const q = encodeURIComponent(STORE.mapQuery);

  return (
    <section aria-labelledby="map-heading" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-12">
        <div className="flex flex-col items-center text-center">
          <Eyebrow>Visit Us</Eyebrow>
          <h2
            id="map-heading"
            className="mt-5 font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal leading-[1.12] tracking-tight text-[#1C1814]"
          >
            Find our <span className="italic text-[#9E7518]">boutique.</span>
          </h2>
          <p className="mt-4 max-w-xl text-base font-light leading-relaxed text-stone-600">
            Step into our showroom to experience our fine gold, sterling silver,
            and bespoke collections in person.
          </p>
        </div>

        {/* Map, aligned to the same content width/padding as the other sections */}
        <div className="relative mt-12 h-[440px] sm:h-[500px] lg:h-[540px] overflow-hidden rounded-[2rem] border border-[#E8DAC2] shadow-[0_30px_80px_-50px_rgba(158,117,24,0.5)]">
          <iframe
            title={`Map showing ${STORE.name}`}
            src={`https://www.google.com/maps?q=${q}&output=embed`}
            className="absolute inset-0 h-full w-full grayscale-[35%] contrast-[1.05]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          <div className="pointer-events-none absolute inset-x-4 bottom-4 sm:inset-x-auto sm:left-8 sm:bottom-8 sm:w-[360px]">
            <div className="pointer-events-auto rounded-2xl border border-[#D9BE85]/30 bg-[#2A1630]/95 p-6 text-[#EFE3F0] shadow-2xl backdrop-blur">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#D9BE85]">
                {STORE.city}
              </p>
              <h3 className="mt-2 font-serif text-2xl text-white">
                {STORE.name}
              </h3>
              <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-[#D9C4DB]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D9BE85]" />
                {STORE.address}
              </p>
              <p className="mt-2 flex items-center gap-2 text-xs text-[#B596B5]">
                <Clock className="h-4 w-4 shrink-0 text-[#D9BE85]" />
                {CONTACT.hours}
              </p>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 bg-[#9A1E2E] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#7F1825]"
              >
                <Navigation className="h-3.5 w-3.5" />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
