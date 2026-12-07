import Image from "next/image";
import { Eyebrow } from "./AboutShared";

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

export function OurStory() {
  return (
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
              <span className="italic text-[#9E7518]">Inspired by Design.</span>
            </h2>

            <div className="mt-7 space-y-5 text-stone-600 text-base leading-relaxed font-light max-w-2xl">
              <p>
                Established in 2022, SK Jewellers (Sarju Prasad Kamlesh Chandra)
                brings together generations of jewellery heritage and a
                contemporary approach to design.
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
  );
}
