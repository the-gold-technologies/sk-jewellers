import { ShieldCheck, PenTool, Gem, HeartHandshake } from "lucide-react";
import { Eyebrow, JAALI_PATTERN } from "./AboutShared";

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

export function OurPromise() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden bg-[radial-gradient(ellipse_90%_85%_at_50%_0%,#3A1F42_0%,#2A1630_45%,#1A0D1F_100%)]">
      {/* Gold jaali lattice, fading out toward the edges */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.08] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_45%,black,transparent)]"
        style={{
          backgroundImage: `url("${JAALI_PATTERN}")`,
          backgroundSize: "64px 64px",
        }}
      />
      {/* Soft glows: gold from above, plum shimmer from the corner */}
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[820px] h-[400px] rounded-full bg-[#C59B27]/15 blur-[110px]"
      />
      <div
        aria-hidden
        className="absolute -bottom-48 -left-32 w-[560px] h-[440px] rounded-full bg-[#7A3B6E]/25 blur-[110px]"
      />
      {/* Gold hairlines framing the band */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C59B27]/70 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#C59B27]/70 to-transparent"
      />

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
              className="group relative rounded-2xl p-8 lg:p-9 bg-white/[0.04] backdrop-blur-sm border border-[#C9A3C4]/15 hover:border-[#C59B27]/55 hover:bg-white/[0.07] hover:-translate-y-1 transition-all duration-300"
            >
              <span
                aria-hidden
                className="absolute top-6 right-7 font-serif text-sm text-[#E5C378]/40"
              >
                0{i + 1}
              </span>
              <span className="w-12 h-12 rounded-full bg-gradient-to-br from-[#E5C378]/20 to-transparent border border-[#E5C378]/40 flex items-center justify-center text-[#E5C378] group-hover:bg-[#C59B27] group-hover:border-[#C59B27] group-hover:text-[#1A0D1F] transition-colors">
                <Icon className="w-5 h-5" strokeWidth={1.5} />
              </span>
              <h3 className="mt-6 font-serif text-xl text-white">{title}</h3>
              <span className="mt-3 block h-px w-8 bg-[#C59B27]/70 transition-all duration-500 group-hover:w-14" />
              <p className="mt-3 text-sm text-[#E3D3E6]/80 leading-relaxed font-light">
                {text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
