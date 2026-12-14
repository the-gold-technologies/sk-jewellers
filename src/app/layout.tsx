import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { SOCIAL_LINKS } from "@/data/jewelleryData";
import { getSiteUrl, SITE_LEGAL_NAME, SITE_NAME } from "@/lib/siteConfig";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const siteUrl = getSiteUrl();
const defaultTitle =
  "SK Jewellers | Fine Gold, Sterling Silver, Puja Silverware & Gemstones";
const defaultDescription =
  "SK Jewellers (Sarju Prasad Kamlesh Chandra) in Sector 121, Noida — BIS hallmarked 22K/18K gold, 925 sterling silver, consecrated puja silverware, divine idols, Studex® ear piercing, Govt. Lab-certified gemstones, healing crystals, and bullion.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s",
  },
  description: defaultDescription,
  keywords: [
    "SK Jewellers",
    "Sarju Prasad Kamlesh Chandra",
    "Jewellers in Noida Sector 121",
    "Cleo Street Market Jewellers",
    "22K BIS Hallmarked Gold",
    "925 Sterling Silver",
    "Puja Silverware",
    "Divine Idols",
    "Studex Ear Piercing",
    "Govt Lab Certified Gemstones",
    "Healing Crystals",
    "Gold and Silver Bullion",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: SITE_NAME,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/images/luxora-hero.jpg",
        width: 1200,
        height: 630,
        alt: "SK Jewellers — Fine Luxury Jewellery & Sacred Silverware",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/images/luxora-hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  name: SITE_LEGAL_NAME,
  alternateName: SITE_NAME,
  url: siteUrl,
  logo: `${siteUrl}/images/brand/sk-logo-emblem.png`,
  image: `${siteUrl}/images/luxora-hero.jpg`,
  description: defaultDescription,
  telephone: "+91-9811409242",
  email: "sarjuprasadkamleshchandra@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Shop No. 144 A, First Floor, CLEO STREET Market, Near Cleo County, Sector 121",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    postalCode: "201307",
    addressCountry: "IN",
  },
  sameAs: [SOCIAL_LINKS.instagram, SOCIAL_LINKS.facebook],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917] selection:bg-[#C59B27]/20 selection:text-[#8C6411]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
