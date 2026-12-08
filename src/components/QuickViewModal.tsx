"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Star, MessageCircle } from "lucide-react";
import {
  Product,
  getCategoryName,
  getSubProductLabel,
  getWhatsAppLink,
} from "@/data/jewelleryData";

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
}) => {
  const [activeImage, setActiveImage] = useState<string>("");
  if (!product) return null;

  const certification =
    product.certification ??
    (product.category === "Gold" ? "BIS HUID Certified 100% Genuine" : null);
  const thumbnails = [product.image, product.secondaryImage].filter(
    (img): img is string => !!img,
  );
  // Ignore a selection left over from a previously opened product.
  const currentImg = thumbnails.includes(activeImage)
    ? activeImage
    : product.image;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="relative bg-[#FAF7F2] rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-[#C59B27]/40 max-h-[90vh] flex flex-col md:flex-row">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-stone-700 shadow-md transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Image & Thumbnails */}
        <div className="md:w-1/2 p-6 flex flex-col justify-between bg-white border-r border-[#C59B27]/20">
          <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-stone-100 border border-stone-200">
            <Image
              src={currentImg}
              alt={product.name}
              fill
              className="object-cover"
            />
            {product.tag && (
              <span className="absolute top-3 left-3 bg-[#F3EADB] text-[#8C6411] text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#C59B27]/30">
                {product.tag}
              </span>
            )}
          </div>

          {/* Thumbnail switcher */}
          {thumbnails.length > 1 && (
            <div className="flex gap-3 mt-4">
              {thumbnails.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActiveImage(img)}
                  className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                    currentImg === img
                      ? "border-[#C59B27] scale-105"
                      : "border-stone-200 opacity-70"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`View ${i + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Product Details */}
        <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto space-y-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8C6411]">
              {/* <Sparkles className="w-3.5 h-3.5" /> */}
              <span>
                {getCategoryName(product.category)} •{" "}
                {getSubProductLabel(product.category, product.subProduct)}
              </span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#1C1814] mt-1 leading-snug">
              {product.name}
            </h2>

            {/* Ratings */}
            {product.rating !== undefined && (
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(product.rating ?? 0)
                          ? "fill-amber-500 text-amber-500"
                          : "text-stone-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-stone-800">
                  {product.rating}
                </span>
                <span className="text-xs text-stone-500">
                  ({product.reviewsCount} verified reviews)
                </span>
              </div>
            )}
          </div>

          {/* Contact for price & availability */}
          <div className="pt-4 border-t border-stone-200 space-y-2">
            <a
              href={getWhatsAppLink(product.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-full bg-[#1E7B45] hover:bg-[#145C33] text-white text-xs font-semibold tracking-[0.15em] uppercase transition-colors shadow-xs"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Contact Us on WhatsApp</span>
            </a>
            <p className="text-[11px] text-stone-500">
              Message us for today&apos;s price and availability.
            </p>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
            {product.description}
          </p>

          {/* Specifications Table */}
          <div className="bg-white p-3.5 rounded-xl border border-stone-200 space-y-2 text-xs">
            <div className="flex justify-between text-stone-600">
              <span className="font-medium text-stone-500">
                Purity Certification:
              </span>
              <span className="font-semibold text-[#1C1814]">
                {product.purity}
              </span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span className="font-medium text-stone-500">Weight / Size:</span>
              <span className="font-semibold text-[#1C1814]">
                {product.weight}
              </span>
            </div>
            {certification && (
              <div className="flex justify-between text-stone-600">
                <span className="font-medium text-stone-500">
                  Certification:
                </span>
                <span className="font-semibold text-emerald-700">
                  {certification}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
