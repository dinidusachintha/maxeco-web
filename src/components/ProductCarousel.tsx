'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, Leaf } from 'lucide-react';
import { PRODUCTS, ProductItem } from '@/data/products';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

const AUTO_SLIDE_MS = 4600;

interface ProductCarouselProps {
  onSelectProduct: (product: ProductItem) => void;
}

export const ProductCarousel: React.FC<ProductCarouselProps> = ({ onSelectProduct }) => {
  const featuredProducts = useMemo(() => PRODUCTS.filter((p) => p.featured), []);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const current = featuredProducts[activeIdx];
  const shouldAutoAdvance = !isHovered && featuredProducts.length > 1;

  useEffect(() => {
    if (!shouldAutoAdvance) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % featuredProducts.length);
    }, AUTO_SLIDE_MS);
    return () => window.clearInterval(id);
  }, [shouldAutoAdvance, activeIdx, featuredProducts.length]);

  if (featuredProducts.length === 0 || !current) {
    return null;
  }

  const formatIndex = (idx: number) => (idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`);
  const totalFormatted =
    featuredProducts.length < 10
      ? `0${featuredProducts.length}`
      : `${featuredProducts.length}`;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative overflow-hidden bg-[#0D141D] border border-white/12"
    >
      {/* Top Live Emerald Auto-Slide Progress Rail */}
      {featuredProducts.length > 1 && (
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/10 z-20 overflow-hidden">
          {shouldAutoAdvance && (
            <motion.div
              key={`progress-${current.id}-${activeIdx}`}
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: AUTO_SLIDE_MS / 1000, ease: 'linear' }}
              className="h-full bg-[#22C55E]"
            />
          )}
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -28 }}
          transition={{ duration: 0.42, ease: ARCHITECTURAL_EASE }}
          className="p-6 sm:p-10 lg:p-12"
        >
          {/* Top Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#22C55E]">
                /// {current.category}
              </span>
              <span className="px-2.5 py-0.5 bg-white/[0.06] border border-white/12 font-mono text-[11px] text-white/80">
                {current.code}
              </span>
              {current.isEcoCertified && (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#22C55E]/90">
                  <Leaf className="w-3 h-3" />
                  Eco-Engineered
                </span>
              )}
            </div>

            <span className="font-mono text-xs tracking-[0.16em] text-white/45">
              {formatIndex(activeIdx)} / {totalFormatted}
            </span>
          </div>

          {/* Clean Two-Column Content: Overview + Highlights */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-7 sm:pt-9">
            {/* Left: Product Title, Description & Key Specs */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-7">
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl sm:text-3xl lg:text-[40px] font-normal tracking-[-0.025em] leading-[1.1] text-white">
                    {current.name}
                  </h3>
                  <p className="font-editorial italic text-xl sm:text-2xl text-white/60 mt-1.5">
                    {current.tagline}
                  </p>
                </div>

                <p className="text-sm sm:text-[15px] text-white/70 leading-relaxed font-light max-w-2xl">
                  {current.description}
                </p>
              </div>

              {/* Compact Technical Specs Strip */}
              {current.specs.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-5 border-t border-white/10">
                  {current.specs.slice(0, 3).map((spec) => (
                    <div key={spec.label}>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                        {spec.label}
                      </span>
                      <span className="block text-sm text-white/90 mt-1 font-normal">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Key Highlights & Actions */}
            <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-10 flex flex-col justify-between gap-7">
              <div className="space-y-4">
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                  Key Highlights
                </span>
                <ul className="space-y-3">
                  {current.benefits.slice(0, 4).map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm text-white/85 font-light leading-snug"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onSelectProduct(current)}
                  className="inline-flex items-center justify-between gap-6 px-5 py-3 bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-white text-sm font-medium transition-all duration-250 group cursor-pointer"
                >
                  <span>View Specifications</span>
                  <span className="w-7 h-7 border border-[#22C55E]/80 group-hover:bg-[#22C55E] text-[#22C55E] group-hover:text-[#040E1A] flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </button>

                <Link
                  href="/products"
                  className="text-xs font-mono uppercase tracking-[0.16em] text-white/55 hover:text-[#22C55E] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>All Products</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
