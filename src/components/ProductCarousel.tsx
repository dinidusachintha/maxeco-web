'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Leaf,
  Pause,
  Play,
} from 'lucide-react';
import { PRODUCTS, ProductItem } from '@/data/products';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';
import { OptimizedImage } from './OptimizedImage';

const AUTO_SLIDE_MS = 4200;

interface ProductCarouselProps {
  onSelectProduct: (product: ProductItem) => void;
}

export const ProductCarousel: React.FC<ProductCarouselProps> = ({ onSelectProduct }) => {
  const featuredProducts = useMemo(() => PRODUCTS.filter((p) => p.featured), []);
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const current = featuredProducts[activeIdx];

  useEffect(() => {
    if (!isPlaying || dropdownOpen || featuredProducts.length <= 1) return;
    const id = window.setInterval(() => {
      setDirection(1);
      setActiveIdx((prev) => (prev + 1) % featuredProducts.length);
    }, AUTO_SLIDE_MS);
    return () => window.clearInterval(id);
  }, [isPlaying, dropdownOpen, activeIdx, featuredProducts.length]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownOpen]);

  const navigate = useCallback(
    (nextIndex: number) => {
      if (featuredProducts.length === 0) return;
      const wrapped = (nextIndex + featuredProducts.length) % featuredProducts.length;
      setDirection(nextIndex >= activeIdx ? 1 : -1);
      setActiveIdx(wrapped);
    },
    [activeIdx, featuredProducts.length]
  );

  if (featuredProducts.length === 0 || !current) {
    return null;
  }

  return (
    <div className="relative">
      {/* Top Dropdown Selector & Slideshow Controls */}
      {featuredProducts.length > 1 && (
        <div className="relative z-40 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4 mb-6 sm:mb-7">
          {/* Custom Glass Product Selector Dropdown */}
          <div ref={dropdownRef} className="relative w-full sm:w-96 z-30">
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
              className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-white border text-left transition-colors cursor-pointer ${
                dropdownOpen
                  ? 'border-[#3FA34D] shadow-md'
                  : 'border-[#D8E6DC] hover:border-[#3FA34D] shadow-xs'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="shrink-0 w-7 h-7 rounded-lg bg-[#0E3B25] text-white font-mono text-[11px] flex items-center justify-center">
                  {activeIdx + 1 < 10 ? `0${activeIdx + 1}` : activeIdx + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#3FA34D] truncate">
                    {current.category}
                  </p>
                  <p className="text-sm font-medium text-[#0E3B25] truncate">
                    {current.name}
                  </p>
                </div>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-[#0E3B25] shrink-0 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180 text-[#3FA34D]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
                  role="listbox"
                  aria-label="Select a product"
                  className="absolute left-0 right-0 mt-2 rounded-2xl glass-panel border border-[#D8E6DC] py-1.5 max-h-80 overflow-y-auto shadow-xl"
                >
                  {featuredProducts.map((item, idx) => {
                    const isCurrent = idx === activeIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="option"
                        aria-selected={isCurrent}
                        onClick={() => {
                          navigate(idx);
                          setDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-[#EAF5EC] text-[#0E3B25]'
                            : 'hover:bg-[#F6F9F6] text-[#0E3B25]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-[#F6F9F6] border border-[#D8E6DC] p-1 shrink-0 flex items-center justify-center overflow-hidden">
                            <img
                              src={item.image}
                              alt={item.name}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#0E3B25] truncate">
                              {item.name}
                            </p>
                            <p className="text-[11px] font-mono text-[#4A6155] truncate">
                              {item.code} · {item.category}
                            </p>
                          </div>
                        </div>

                        {isCurrent && (
                          <span className="w-5 h-5 rounded-full bg-[#3FA34D] text-white flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Auto / Prev / Next Controls */}
          <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause auto-slide' : 'Resume auto-slide'}
              className={`h-10 px-3.5 rounded-full border text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer ${
                isPlaying
                  ? 'bg-[#EAF5EC] border-[#3FA34D] text-[#0E3B25]'
                  : 'bg-white border-[#D8E6DC] text-[#4A6155] hover:border-[#3FA34D]'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#3FA34D]" />
                  <span>Auto</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Paused</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate(activeIdx - 1)}
              aria-label="Previous solution"
              className="w-10 h-10 rounded-full border border-[#D8E6DC] hover:border-[#3FA34D] hover:text-[#3FA34D] text-[#0E3B25] flex items-center justify-center transition-colors cursor-pointer bg-white"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate(activeIdx + 1)}
              aria-label="Next solution"
              className="w-10 h-10 rounded-full border border-[#D8E6DC] hover:border-[#3FA34D] hover:text-[#3FA34D] text-[#0E3B25] flex items-center justify-center transition-colors cursor-pointer bg-white"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Clean White Showcase Card */}
      <div className="relative rounded-3xl overflow-hidden bg-white border border-[#D3E5D8] shadow-[0_24px_60px_-28px_rgba(10,46,29,0.18)]">
        {/* Solid Light-Green Auto-Slide Progress Bar */}
        {featuredProducts.length > 1 && (
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#EAF5EC] z-20 overflow-hidden">
            {isPlaying && !dropdownOpen && (
              <motion.div
                key={`progress-${current.id}-${activeIdx}`}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: AUTO_SLIDE_MS / 1000, ease: 'linear' }}
                className="h-full bg-[#3FA34D]"
              />
            )}
          </div>
        )}

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 36 : -36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -36 : 36 }}
            transition={{ duration: 0.5, ease: ARCHITECTURAL_EASE }}
            className="grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Visual Pane */}
            <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[380px] lg:min-h-[500px] overflow-hidden bg-[#F6F9F6] flex items-center justify-center px-5 pt-14 pb-12 sm:p-10">
              <OptimizedImage
                src={current.image}
                alt={current.name}
                wrapperClassName="w-full h-[240px] sm:h-[360px] lg:h-[420px] rounded-2xl flex items-center justify-center"
                className="w-full h-full object-contain"
              />
              <div className="absolute top-3.5 left-3.5 sm:top-5 sm:left-5 flex items-center gap-2">
                <span className="px-2.5 sm:px-3 py-1 rounded-full bg-white border border-[#D8E6DC] text-[#0E3B25] font-mono text-[10px] sm:text-[11px] font-medium tracking-wider">
                  {current.code}
                </span>
                {current.isEcoCertified && (
                  <span className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full bg-[#3FA34D] text-white text-[10px] sm:text-[11px] font-medium">
                    <Leaf className="w-3 h-3" />
                    Eco-Engineered
                  </span>
                )}
              </div>
              <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-5 sm:left-5 sm:right-5 flex items-center justify-between text-[#0E3B25] text-[11px] sm:text-xs font-mono">
                <span className="px-2.5 sm:px-3 py-1 rounded-full bg-white border border-[#D8E6DC]">
                  {current.category}
                </span>
                {featuredProducts.length > 1 && (
                  <span className="px-2.5 sm:px-3 py-1 rounded-full bg-white border border-[#D8E6DC]">
                    {activeIdx + 1 < 10 ? `0${activeIdx + 1}` : activeIdx + 1} /{' '}
                    {featuredProducts.length < 10
                      ? `0${featuredProducts.length}`
                      : featuredProducts.length}
                  </span>
                )}
              </div>
            </div>

            {/* Content Pane */}
            <div className="lg:col-span-6 p-5 sm:p-10 lg:p-12 flex flex-col justify-between bg-white">
              <div className="space-y-4 sm:space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#3FA34D]">
                  {current.category}
                </p>

                <div>
                  <h3 className="text-xl sm:text-3xl font-medium tracking-tight text-[#0E3B25]">
                    {current.name}
                  </h3>
                  <p className="font-editorial italic text-lg sm:text-xl text-[#3FA34D] mt-1">
                    {current.tagline}
                  </p>
                </div>

                <p className="text-sm sm:text-[15px] text-[#4A6155] leading-relaxed">
                  {current.description}
                </p>

                <ul className="space-y-2 sm:space-y-2.5 pt-1 sm:pt-2">
                  {current.benefits.slice(0, 4).map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-[13.5px] sm:text-sm text-[#0E3B25]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#3FA34D] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                {current.highlightsImage && (
                  <div className="pt-1 sm:pt-2">
                    <div className="rounded-2xl overflow-hidden border border-[#D8E6DC] bg-white p-1.5 sm:p-2">
                      <img
                        src={current.highlightsImage}
                        alt={`${current.name} highlights`}
                        className="w-full h-auto object-contain"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-[#D8E6DC] flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onSelectProduct(current)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0E3B25] hover:bg-[#3FA34D] text-white text-sm font-medium transition-colors duration-250 cursor-pointer"
                >
                  <span>View Specifications</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <Link
                  href="/products"
                  className="text-sm font-medium text-[#0E3B25] hover:text-[#3FA34D] transition-colors inline-flex items-center justify-center gap-1.5 py-2 sm:py-0"
                >
                  <span>Browse All Products</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Slide Indicator Dots */}
      {featuredProducts.length > 1 && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {featuredProducts.map((item, idx) => {
            const isCurrent = idx === activeIdx;
            return (
              <button
                key={`dot-${item.id}`}
                type="button"
                onClick={() => navigate(idx)}
                aria-label={`Go to ${item.name}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isCurrent
                    ? 'w-8 bg-[#0E3B25]'
                    : 'w-2 bg-[#D8E6DC] hover:bg-[#3FA34D]'
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};
