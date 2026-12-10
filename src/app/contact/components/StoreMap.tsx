import { Eyebrow } from "../../about/components/AboutShared";
import { STORE } from "../contactData";

export function StoreMap() {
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
            src={STORE.mapEmbedSrc}
            className="absolute inset-0 h-full w-full"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
