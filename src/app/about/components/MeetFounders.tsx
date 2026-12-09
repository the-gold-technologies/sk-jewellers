import Image from "next/image";
import { Eyebrow } from "./AboutShared";

interface Founder {
  name: string;
  firstName: string;
  initials: string;
  role: string;
  bio: string[];
  /** Drop the client portrait into /public/about/ and set the path here, e.g. '/about/chandra.jpg' */
  photo?: string;
}

const FOUNDERS: Founder[] = [
  {
    name: "Chandra Kesarwani",
    firstName: "Chandra",
    initials: "CK",
    role: "Creative Direction & Design",
    photo: "/about/chandra.jpg",
    bio: [
      "Born and raised in Mumbai, Chandra grew up surrounded by the world of jewellery. Her father, Shri Annraj Mehta, runs Neelkamal Jewellers in Mumbai, where she developed an early understanding of jewellery design, showroom management and customer expectations.",
      "A trained architect with a natural eye for detail, she brings together traditional jewellery sensibilities and contemporary design thinking, leading the creative and production vision at SK Jewellers.",
    ],
  },
  {
    name: "Abhinav Kesarwani",
    firstName: "Abhinav",
    initials: "AK",
    role: "Business & Customer Relations",
    photo: "/about/abhinav.jpg",
    bio: [
      "Abhinav carries forward a jewellery legacy that dates back nearly six decades, established by his grandfather, Shri Sarju Prasad Kesarwani, in Prayagraj.",
      "A graduate in architecture with over 23 years of experience in the service industry, he brings together design sensibility, business understanding and a strong focus on customer relationships. At SK Jewellers, he leads sales, business operations and accounts.",
    ],
  },
];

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

export function MeetFounders() {
  return (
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
  );
}
