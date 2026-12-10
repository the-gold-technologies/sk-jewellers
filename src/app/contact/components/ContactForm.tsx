"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import {
  Send,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  ChevronDown,
  Check,
} from "lucide-react";
import { Eyebrow } from "../../about/components/AboutShared";
import { CONTACT, STORE } from "../contactData";

const ENQUIRY_TYPES = [
  "Gold Jewellery",
  "Silver Jewellery",
  "Bespoke / Custom Design",
  "Puja Silverware & Idols",
  "Heirloom Redesign",
  "General Question",
];

const inputClass =
  "w-full rounded-xl border border-[#E8DAC2] bg-white px-4 py-3 text-sm text-[#1C1814] placeholder:text-stone-400 outline-none transition focus:border-[#C59B27] focus:ring-2 focus:ring-[#C59B27]/20";
const labelClass =
  "mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-600";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [selectedType, setSelectedType] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [typeError, setTypeError] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setDropdownOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // No backend yet: compose the enquiry in the visitor's email app.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!selectedType) {
      setTypeError(true);
      setDropdownOpen(true);
      return;
    }
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const subject = `Enquiry: ${get("type")} — ${get("name")}`;
    const body = [
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      `Email: ${get("email")}`,
      `Enquiry: ${get("type")}`,
      "",
      get("message"),
    ].join("\n");
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section
      aria-labelledby="contact-form-heading"
      className="py-20 sm:py-28 bg-[#FAF5EE]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 sm:px-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: intro + details */}
        <div className="lg:col-span-5">
          <Eyebrow>Get in Touch</Eyebrow>
          <h2
            id="contact-form-heading"
            className="mt-5 font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal leading-[1.12] tracking-tight text-[#1C1814]"
          >
            Let&rsquo;s start a{" "}
            <span className="italic text-[#9E7518]">conversation.</span>
          </h2>
          <p className="mt-5 max-w-md text-base font-light leading-relaxed text-stone-600">
            Share a few details and our team will get back to you, or visit us
            at our boutique.
          </p>

          <ul className="mt-10 space-y-6">
            <li className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C59B27]/40 bg-white">
                <Phone className="h-4 w-4 text-[#9E7518]" />
              </span>
              <div>
                <p className={labelClass + " mb-1"}>Call Us</p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <a
                    href={CONTACT.phoneHref}
                    className="text-[#1C1814] hover:text-[#9A1E2E] transition-colors"
                  >
                    {CONTACT.phoneDisplay}
                  </a>
                  <span className="text-stone-400">/</span>
                  <a
                    href={CONTACT.secondaryPhoneHref}
                    className="text-[#1C1814] hover:text-[#9A1E2E] transition-colors"
                  >
                    {CONTACT.secondaryPhoneDisplay}
                  </a>
                </div>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C59B27]/40 bg-white">
                <Mail className="h-4 w-4 text-[#9E7518]" />
              </span>
              <div>
                <p className={labelClass + " mb-1"}>Email</p>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-[#1C1814] hover:text-[#9A1E2E] transition-colors"
                >
                  {CONTACT.email}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C59B27]/40 bg-white">
                <MapPin className="h-4 w-4 text-[#9E7518]" />
              </span>
              <div>
                <p className={labelClass + " mb-1"}>Visit Us</p>
                <p className="text-[#1C1814] leading-relaxed">
                  {STORE.address}
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C59B27]/40 bg-white">
                <Clock className="h-4 w-4 text-[#9E7518]" />
              </span>
              <div>
                <p className={labelClass + " mb-1"}>Hours</p>
                <p className="text-[#1C1814]">{CONTACT.hours}</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Right: form card */}
        <div className="lg:col-span-7">
          <div className="rounded-[2rem] border border-[#E8DAC2] bg-white p-6 sm:p-10 shadow-[0_30px_80px_-50px_rgba(158,117,24,0.5)]">
            {sent ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-12 w-12 text-[#9E7518]" />
                <h3 className="mt-5 font-serif text-2xl text-[#1C1814]">
                  Your email is ready to send
                </h3>
                <p className="mt-3 max-w-sm text-sm font-light leading-relaxed text-stone-600">
                  We&rsquo;ve opened your email app with your enquiry filled in.
                  Just press send and we&rsquo;ll be in touch.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A1E2E] hover:underline"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 gap-5 sm:grid-cols-2"
              >
                <div>
                  <label htmlFor="name" className={labelClass}>
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+91"
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="email" className={labelClass}>
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="type-button" className={labelClass}>
                    Enquiry About
                  </label>
                  <div ref={dropdownRef} className="relative">
                    <input type="hidden" name="type" value={selectedType} />
                    <button
                      id="type-button"
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={dropdownOpen}
                      onClick={() => setDropdownOpen((prev) => !prev)}
                      className={`${inputClass} flex items-center justify-between text-left cursor-pointer ${
                        dropdownOpen
                          ? "border-[#C59B27] ring-2 ring-[#C59B27]/20"
                          : ""
                      } ${typeError && !selectedType ? "border-[#9A1E2E]" : ""}`}
                    >
                      <span
                        className={
                          selectedType ? "text-[#1C1814]" : "text-stone-400"
                        }
                      >
                        {selectedType || "Select an option"}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#9E7518] transition-transform duration-200 ${
                          dropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {typeError && !selectedType && (
                      <p className="mt-1.5 text-xs text-[#9A1E2E]">
                        Please select an enquiry topic.
                      </p>
                    )}

                    {dropdownOpen && (
                      <ul
                        role="listbox"
                        aria-labelledby="type-button"
                        className="absolute left-0 right-0 top-full mt-2 z-30 rounded-2xl border border-[#E8DAC2] bg-white py-1.5 shadow-[0_20px_50px_-15px_rgba(28,24,20,0.18)]"
                      >
                        {ENQUIRY_TYPES.map((t) => {
                          const isSelected = selectedType === t;
                          return (
                            <li
                              key={t}
                              role="option"
                              aria-selected={isSelected}
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedType(t);
                                  setTypeError(false);
                                  setDropdownOpen(false);
                                }}
                                className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                                  isSelected
                                    ? "bg-[#FAF5EE] font-medium text-[#9E7518]"
                                    : "text-[#1C1814] hover:bg-[#FAF5EE]/70 hover:text-[#9E7518]"
                                }`}
                              >
                                <span>{t}</span>
                                {isSelected && (
                                  <Check className="h-4 w-4 text-[#9E7518] shrink-0" />
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className={labelClass}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell us what you're looking for…"
                    className={inputClass + " resize-none"}
                  />
                </div>
                <div className="sm:col-span-2 flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-stone-500">
                    We usually reply within one working day.
                  </p>
                  <button
                    type="submit"
                    className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 bg-[#9A1E2E] px-8 py-4 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-md transition-all hover:bg-[#7F1825] hover:shadow-lg cursor-pointer"
                  >
                    <span>Send Enquiry</span>
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
