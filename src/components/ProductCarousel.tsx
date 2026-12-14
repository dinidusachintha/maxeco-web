'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Leaf } from 'lucide-react';
import { PRODUCTS, ProductItem } from '@/data/products';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

interface ProductCarouselProps {
  onSelectProduct: (product: ProductItem) => void;
}

export const ProductCarousel: React.FC<ProductCarouselProps> = ({ onSelectProduct }) => {
  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const current = featuredProducts[activeIdx];

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % featuredProducts.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [paused, featuredProducts.length]);

  const navigate = (nextIndex: number) => {
    setActiveIdx((nextIndex + featuredProducts.length) % featuredProducts.length);
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Top Category Quick-Selector Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {featuredProducts.map((item, idx) => {
            const isCurrent = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(idx)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer ${
                  isCurrent
                    ? 'bg-[#1C1B19] text-[#FAF9F6] shadow-md'
                    : 'bg-white/75 backdrop-blur-md border border-[#E6E0D6] text-[#56493C] hover:bg-white'
                }`}
              >
                <span className="font-mono text-[11px] opacity-60 mr-1.5">
                  0{idx + 1}
                </span>
                {item.shortName}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate(activeIdx - 1)}
            aria-label="Previous solution"
            className="w-10 h-10 rounded-full border border-[#D1C7B8] hover:border-[#6DA323] hover:text-[#6DA323] flex items-center justify-center transition-colors cursor-pointer bg-white"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate(activeIdx + 1)}
            aria-label="Next solution"
            className="w-10 h-10 rounded-full border border-[#D1C7B8] hover:border-[#6DA323] hover:text-[#6DA323] flex items-center justify-center transition-colors cursor-pointer bg-white"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Showcase Card Slideshow */}
      <div className="rounded-3xl overflow-hidden bg-white border border-[#E6E0D6] shadow-[0_24px_60px_-24px_rgba(28,27,25,0.12)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.55, ease: ARCHITECTURAL_EASE }}
            className="grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Visual Pane */}
            <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[400px] lg:min-h-[480px] overflow-hidden bg-[#1C1B19]">
              <motion.img
                src={current.image}
                alt={current.name}
                initial={{ scale: 1.08 }}
                animate={{ scale: 1.0 }}
                transition={{ duration: 1.1, ease: ARCHITECTURAL_EASE }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
              <div className="absolute top-5 left-5 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#1C1B19] font-mono text-[11px] font-medium tracking-wider">
                  {current.code}
                </span>
                {current.isEcoCertified && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#6DA323]/92 text-white text-[11px] font-medium">
                    <Leaf className="w-3 h-3" />
                    Eco-Engineered
                  </span>
                )}
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white/90 text-xs font-mono">
                <span>{current.category}</span>
                <span>
                  0{activeIdx + 1} / 0{featuredProducts.length}
                </span>
              </div>
            </div>

            {/* Content Pane */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div className="space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#6DA323]">
                  {current.category}
                </p>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1C1B19]">
                    {current.name}
                  </h3>
                  <p className="font-editorial italic text-xl text-[#8B7964] mt-1">
                    {current.tagline}
                  </p>
                </div>

                <p className="text-sm sm:text-[15px] text-[#56493C] leading-relaxed">
                  {current.description}
                </p>

                <ul className="space-y-2.5 pt-2">
                  {current.benefits.slice(0, 3).map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm text-[#352E27]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#6DA323] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 mt-8 border-t border-[#E6E0D6] flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onSelectProduct(current)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C1B19] hover:bg-[#6DA323] text-white text-sm font-medium transition-colors duration-300 cursor-pointer"
                >
                  <span>View Specifications</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <Link
                  href="/products"
                  className="text-sm font-medium text-[#56493C] hover:text-[#6DA323] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Browse All Products</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
