"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, MessageCircle, ArrowRight } from "lucide-react";
import { CategoryInfo, Product } from "@/data/jewelleryData";
import { QuickViewModal } from "@/components/QuickViewModal";

interface CategoryCollectionViewProps {
  category: CategoryInfo;
  products: Product[];
}

export const CategoryCollectionView: React.FC<CategoryCollectionViewProps> = ({
  category,
  products,
}) => {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null,
  );

  return (
    <section className="py-14 sm:py-20 bg-[#FBF9F5]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {products.length === 0 ? (
          <div className="max-w-2xl mx-auto text-center py-16 sm:py-20 px-8 bg-white rounded-3xl border border-dashed border-[#C59B27]/40 shadow-xs">
            <span className="text-[11px] uppercase font-bold tracking-[0.25em] text-[#9E7518] block mb-3">
              {category.name}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1A1A1A] font-normal">
              New pieces arriving soon.
            </h2>
            <p className="mt-3 text-stone-600 text-sm sm:text-base font-light leading-relaxed">
              Visit our store or contact us to enquire.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://wa.me/919876500000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3 bg-[#9A1E2E] hover:bg-[#801420] text-white text-xs font-semibold tracking-[0.18em] uppercase rounded-full transition-colors shadow-xs cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire on WhatsApp</span>
              </a>
              <Link
                href="/#product-explorer"
                className="inline-flex items-center gap-2 px-7 py-3 bg-[#7D806C] hover:bg-[#6B6E5A] text-white text-xs font-medium tracking-[0.18em] uppercase rounded-full transition-colors shadow-xs"
              >
                <span>Explore All Collections</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {products.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-2xl sm:rounded-3xl border border-stone-200/80 hover:border-[#C59B27]/40 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer"
                onClick={() => setQuickViewProduct(product)}
              >
                <div className="p-3 sm:px-4 sm:pt-4 pb-0">
                  <div className="relative aspect-square w-full rounded-xl sm:rounded-2xl overflow-hidden bg-[#FAF7F2]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    {product.tag && (
                      <span className="absolute top-3 left-3 bg-black/75 text-[#E5C378] text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full backdrop-blur-xs">
                        {product.tag}
                      </span>
                    )}
                    <div
                      className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-stone-700 hover:text-black shadow-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
                      title="Quick View"
                    >
                      <Eye className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-4 text-center flex-1 flex flex-col items-center justify-between">
                  <div className="w-full">
                    <h2 className="font-serif text-lg sm:text-xl font-normal text-[#1A1A1A] group-hover:text-[#9E7518] transition-colors line-clamp-1">
                      {product.shortName || product.name}
                    </h2>
                    <div className="flex items-center justify-center gap-2 mt-1.5">
                      <span className="text-sm sm:text-base font-semibold text-[#1A1A1A]">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-xs text-stone-400 line-through">
                          ₹{product.originalPrice.toLocaleString("en-IN")}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-stone-400 uppercase tracking-widest font-medium block mt-1">
                      {product.purity}
                    </span>
                  </div>

                  <div className="w-full pt-3 mt-3 border-t border-stone-100 flex items-center justify-center">
                    <span className="text-xs sm:text-[13px] font-medium tracking-wide text-stone-800 group-hover:text-[#9E7518] inline-flex items-center gap-1.5 transition-colors">
                      <span>Explore Now</span>
                      <span className="group-hover:translate-x-1.5 transition-transform duration-300">
                        →
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        currency="INR"
      />
    </section>
  );
};
