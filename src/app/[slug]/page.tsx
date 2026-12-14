import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CategoryCollectionView } from "@/components/CategoryCollectionView";
import { CATEGORIES_DATA, PRODUCTS_DATA } from "@/data/jewelleryData";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CATEGORIES_DATA.map((cat) => ({
    slug: cat.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES_DATA.find((c) => c.slug === slug);

  if (!category) {
    return {
      title: "Collection | SK Jewellers",
    };
  }

  return {
    title: `${category.name} | SK Jewellers`,
    description: category.description,
    alternates: {
      canonical: `/${category.slug}`,
    },
    openGraph: {
      title: `${category.name} | SK Jewellers`,
      description: category.description,
      url: `/${category.slug}`,
      images: [category.image],
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = CATEGORIES_DATA.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const products = PRODUCTS_DATA.filter((p) => p.category === category.id);

  return (
    <main className="min-h-screen w-full bg-[#FAF5EE] text-[#1C1917] selection:bg-[#C59B27]/20 selection:text-[#8C6411]">
      <Header />

      {/* Category Hero Banner */}
      <section className="relative bg-[#FAF5EE] border-b border-[#C59B27]/20 py-14 sm:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <nav
            aria-label="Breadcrumb"
            className="text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-6 flex items-center gap-2"
          >
            <Link href="/" className="hover:text-[#9A1E2E] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#8C6411] font-semibold">
              {category.name}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-[11px] uppercase font-bold tracking-[0.25em] text-[#9E7518] block">
                {category.bannerHighlight}
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#1A1A1A] tracking-tight leading-tight">
                {category.name}
              </h1>
              <p className="font-serif italic text-lg sm:text-xl text-[#8C6411]">
                {category.tagline}
              </p>
              <p className="text-stone-600 text-sm sm:text-base font-light leading-relaxed max-w-2xl">
                {category.description}
              </p>
              <div className="pt-2">
                <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-[#C59B27]/30 text-[11px] uppercase tracking-wider font-semibold text-[#8C6411]">
                  {category.purityBadge}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full max-w-md mx-auto rounded-3xl overflow-hidden border border-[#E8DAC2] shadow-md bg-white">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 450px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CategoryCollectionView category={category} products={products} />

      <Footer />
    </main>
  );
}
