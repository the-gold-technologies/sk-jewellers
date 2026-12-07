"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Eyebrow } from "../../about/components/AboutShared";
import { CONTACT } from "../contactData";

// Answers are based on claims already made elsewhere on the site — review before launch.
const FAQS = [
  {
    q: "Is your gold jewellery hallmarked?",
    a: "Yes. All our gold jewellery is BIS hallmarked, so every piece is exactly the purity it promises to be.",
  },
  {
    q: "Is your silver certified?",
    a: "Our silver jewellery is certified 925 sterling silver, and our puja silverware is crafted with the same care for purity.",
  },
  {
    q: "Can you create a custom or bespoke piece?",
    a: "Absolutely. Our architect-led design team works with you from the first sketch to the finished piece, so it is made around your story.",
  },
  {
    q: "Can you redesign an old family heirloom?",
    a: "Yes. We can reimagine a family heirloom into a piece you will wear today, while respecting what makes it meaningful. Bring it in and we'll talk through the options.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept UPI, Visa, Mastercard and Net Banking.",
  },
  {
    q: "What are your boutique timings?",
    a: `Our boutique is open ${CONTACT.hours}. For a dedicated consultation, send us an enquiry and we'll set aside time for you.`,
  },
];

export function ContactFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className="py-20 sm:py-28 bg-[#FAF5EE]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 sm:px-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Eyebrow>FAQ</Eyebrow>
            <h2
              id="faq-heading"
              className="mt-5 font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal leading-[1.12] tracking-tight text-[#1C1814]"
            >
              Questions,{" "}
              <span className="italic text-[#9E7518]">answered.</span>
            </h2>
            <p className="mt-5 text-base font-light leading-relaxed text-stone-600">
              Can&rsquo;t find what you&rsquo;re looking for? Write to us at{" "}
              <a
                href={`mailto:${CONTACT.email}`}
                className="text-[#9A1E2E] underline-offset-4 hover:underline"
              >
                {CONTACT.email}
              </a>
              .
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 divide-y divide-[#E8DAC2] border-y border-[#E8DAC2]">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => handleToggle(i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
                >
                  <span
                    className={`font-serif text-lg sm:text-xl transition-colors duration-300 ${
                      isOpen ? "text-[#9E7518]" : "text-[#1C1814]"
                    }`}
                  >
                    {item.q}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 border-[#2A1630] bg-[#2A1630] text-[#D9BE85]"
                        : "border-[#C59B27]/40 text-[#9E7518]"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-14 text-[15px] font-light leading-relaxed text-stone-600">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
