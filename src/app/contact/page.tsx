import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactHero } from "./components/ContactHero";
import { ContactForm } from "./components/ContactForm";
import { StoreMap } from "./components/StoreMap";
import { ContactFaq } from "./components/ContactFaq";

export const metadata: Metadata = {
  title: "Contact Us | SK Jewellers",
  description:
    "Get in touch with SK Jewellers in Sector 121, Noida (CLEO STREET Market). Send an enquiry, find our showroom on the map, or read answers to common questions.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | SK Jewellers",
    description:
      "Get in touch with SK Jewellers in Sector 121, Noida (CLEO STREET Market). Send an enquiry, find our showroom on the map, or read answers to common questions.",
    url: "/contact",
    images: ["/images/contact-hero-atelier.jpg"],
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF5EE] text-[#1C1917] selection:bg-[#C59B27]/20 selection:text-[#8C6411]">
      <Header />
      <ContactHero />
      <ContactForm />
      <StoreMap />
      <ContactFaq />
      <Footer />
    </main>
  );
}
