import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AboutHero } from "./components/AboutHero";
import { OurStory } from "./components/OurStory";
import { MeetFounders } from "./components/MeetFounders";
import { OurPromise } from "./components/OurPromise";
import { CraftsmanshipWorld } from "./components/CraftsmanshipWorld";
import { CommitmentCta } from "./components/CommitmentCta";

export const metadata: Metadata = {
  title: "About Us | SK Jewellers",
  description:
    "Established in 2022, SK Jewellers (Sarju Prasad Kamlesh Chandra) brings together generations of jewellery heritage and a contemporary approach to design.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us | SK Jewellers",
    description:
      "Established in 2022, SK Jewellers (Sarju Prasad Kamlesh Chandra) brings together generations of jewellery heritage and a contemporary approach to design.",
    url: "/about",
    images: ["/images/about-trust-craft.jpg"],
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF5EE] text-[#1C1917] selection:bg-[#C59B27]/20 selection:text-[#8C6411]">
      <Header />
      <AboutHero />
      <OurStory />
      <MeetFounders />
      <OurPromise />
      <CraftsmanshipWorld />
      <CommitmentCta />
      <Footer />
    </main>
  );
}
