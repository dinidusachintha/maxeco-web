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

const AUTO_SLIDE_MS = 4600;

interface ProductCarouselProps {
  onSelectProduct: (product: ProductItem) => void;
}

export const ProductCarousel: React.FC<ProductCarouselProps> = ({ onSelectProduct }) => {
  const featuredProducts = useMemo(() => PRODUCTS.filter((p) => p.featured), []);
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const current = featuredProducts[activeIdx];
  const shouldAutoAdvance =
    isPlaying && !isHovered && !dropdownOpen && featuredProducts.length > 1;

  useEffect(() => {
    if (!shouldAutoAdvance) return;
    const id = window.setInterval(() => {
      setDirection(1);
      setActiveIdx((prev) => (prev + 1) % featuredProducts.length);
    }, AUTO_SLIDE_MS);
    return () => window.clearInterval(id);
  }, [shouldAutoAdvance, activeIdx, featuredProducts.length]);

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

  const formatIndex = (idx: number) => (idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`);
  const totalFormatted =
    featuredProducts.length < 10
      ? `0${featuredProducts.length}`
      : `${featuredProducts.length}`;

  return (
    <div className="relative">
      {/* Top Dark Architectural Control Bar: Product Dropdown + Slideshow Controls */}
      {featuredProducts.length > 1 && (
        <div className="relative z-40 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4 mb-5 sm:mb-6">
          {/* Custom Dark Glass Product Selector Dropdown */}
          <div ref={dropdownRef} className="relative w-full sm:w-[400px] z-30">
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
              className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 bg-white/[0.04] hover:bg-white/[0.08] border text-left transition-colors cursor-pointer ${
                dropdownOpen
                  ? 'border-[#22C55E]/70 bg-white/[0.08]'
                  : 'border-white/12'
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="shrink-0 w-8 h-8 border border-[#22C55E]/70 bg-[#22C55E]/10 text-[#22C55E] font-mono text-[11px] flex items-center justify-center">
                  {formatIndex(activeIdx)}
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#22C55E] truncate">
                    {current.category}
                  </p>
                  <p className="text-sm font-normal text-white truncate">
                    {current.name}
                  </p>
                </div>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-white/70 shrink-0 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180 text-[#22C55E]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.99 }}
                  transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
                  role="listbox"
                  aria-label="Select a product"
                  className="absolute left-0 right-0 mt-2 bg-[#0D141D]/98 backdrop-blur-xl border border-white/15 py-1.5 max-h-80 overflow-y-auto shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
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
                            ? 'bg-[#22C55E]/14 text-white'
                            : 'hover:bg-white/[0.06] text-white/85'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 bg-white border border-white/15 p-1 shrink-0 flex items-center justify-center overflow-hidden">
                            <img
                              src={item.image}
                              alt={item.name}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-normal text-white truncate">
                              {item.name}
                            </p>
                            <p className="text-[11px] font-mono text-white/50 truncate">
                              {item.code} · {item.category}
                            </p>
                          </div>
                        </div>

                        {isCurrent && (
                          <span className="w-5 h-5 bg-[#22C55E] text-[#040E1A] flex items-center justify-center shrink-0">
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

          {/* Slide Counter + Auto / Prev / Next Controls */}
          <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
            <div className="hidden md:flex items-center gap-2 pr-2 font-mono text-xs tracking-[0.16em] text-white/55">
              <span className="text-white">{formatIndex(activeIdx)}</span>
              <span>/</span>
              <span>{totalFormatted}</span>
            </div>

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause auto-slide' : 'Resume auto-slide'}
              className={`h-10 px-4 border text-[11px] font-mono uppercase tracking-[0.16em] flex items-center gap-2 transition-colors cursor-pointer ${
                isPlaying
                  ? 'bg-white/[0.08] border-[#22C55E]/60 text-white hover:bg-white/[0.12]'
                  : 'bg-white/[0.03] border-white/12 text-white/60 hover:border-white/30 hover:text-white'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#22C55E]" />
                  <span>Auto</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-white/70" />
                  <span>Paused</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => navigate(activeIdx - 1)}
                aria-label="Previous solution"
                className="w-10 h-10 bg-white/[0.05] hover:bg-[#22C55E] border border-white/12 hover:border-[#22C55E] text-white hover:text-[#040E1A] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate(activeIdx + 1)}
                aria-label="Next solution"
                className="w-10 h-10 bg-white/[0.05] hover:bg-[#22C55E] border border-white/12 hover:border-[#22C55E] text-white hover:text-[#040E1A] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Production Slideshow Stage */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative overflow-hidden bg-[#0D141D] border border-white/12"
      >
        {/* Top Live Emerald Auto-Slide Progress Rail */}
        {featuredProducts.length > 1 && (
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/10 z-30 overflow-hidden">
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

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
            transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
            className="grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Left Stage: Architectural Illuminated Studio Plinth */}
            <div className="lg:col-span-6 p-3.5 sm:p-5 bg-[#090E14] flex flex-col">
              <div className="relative flex-1 min-h-[300px] sm:min-h-[420px] lg:min-h-[520px] bg-white overflow-hidden flex items-center justify-center px-6 pt-16 pb-20 sm:px-10">
                {/* Top Metadata Stamps */}
                <div className="absolute top-4 left-4 right-4 sm:top-5 sm:left-5 sm:right-5 z-10 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 bg-[#0B0F14] text-white font-mono text-[10px] sm:text-[11px] tracking-[0.16em]">
                    {current.code}
                  </span>
                  {current.isEcoCertified && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0B0F14] text-[#22C55E] font-mono text-[10px] uppercase tracking-[0.14em]">
                      <Leaf className="w-3 h-3" />
                      Eco-Engineered
                    </span>
                  )}
                </div>

                {/* Animated Studio Product Hero Image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.06, ease: ARCHITECTURAL_EASE }}
                  className="w-full h-[220px] sm:h-[320px] lg:h-[380px] flex items-center justify-center"
                >
                  <OptimizedImage
                    src={current.image}
                    alt={current.name}
                    wrapperClassName="w-full h-full flex items-center justify-center"
                    className="w-full h-full object-contain drop-shadow-[0_18px_28px_rgba(7,23,43,0.16)]"
                  />
                </motion.div>

                {/* Floating Dark Translucent Reference Bar at Bottom of Plinth */}
                <div className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-5 sm:bottom-5 z-10 px-4 py-3 bg-[#0B0F14]/86 backdrop-blur-md border border-white/12 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#22C55E]">
                      /// {current.category}
                    </span>
                    <span className="block text-xs sm:text-sm text-white/90 truncate mt-0.5">
                      {current.specs[2]?.value || current.specs[0]?.value || 'Commercial Pack'}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-white/75 shrink-0 border-l border-white/15 pl-3">
                    {formatIndex(activeIdx)} / {totalFormatted}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Stage: Dark Obsidian Editorial Specification Sheet */}
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between bg-[#0D141D] lg:border-l border-white/10">
              <div className="space-y-5 sm:space-y-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#22C55E]">
                    /// PRODUCTION LINE {formatIndex(activeIdx)}
                  </span>
                  {current.availableColors && current.availableColors.length > 0 && (
                    <div className="flex items-center gap-1.5">
                      {current.availableColors.slice(0, 4).map((swatch) => (
                        <span
                          key={swatch.name}
                          title={swatch.name}
                          className="w-3.5 h-3.5 rounded-full border border-white/25"
                          style={{ backgroundColor: swatch.hex }}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl xl:text-[36px] font-normal tracking-[-0.02em] leading-[1.12] text-white">
                    {current.name}
                  </h3>
                  <p className="font-editorial italic text-xl sm:text-2xl text-white/60 mt-1.5">
                    {current.tagline}
                  </p>
                </div>

                <p className="text-sm sm:text-[15px] text-white/70 leading-relaxed font-light">
                  {current.description}
                </p>

                {/* Technical Highlights List */}
                <ul className="space-y-2.5 pt-2 border-t border-white/10">
                  {current.benefits.slice(0, 4).map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-[13.5px] sm:text-sm text-white/85 font-light"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                {current.highlightsImage && (
                  <div className="pt-1">
                    <div className="overflow-hidden border border-white/15 bg-white p-1.5 sm:p-2">
                      <img
                        src={current.highlightsImage}
                        alt={`${current.name} highlights`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto object-contain"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Reference-Matched Dark Boxed Primary Action + Secondary Link */}
              <div className="pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onSelectProduct(current)}
                  className="inline-flex items-center justify-between gap-6 px-5 py-3 bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-white text-sm font-medium transition-all duration-250 group cursor-pointer"
                >
                  <span>View Full Specifications</span>
                  <span className="w-7 h-7 border border-[#22C55E]/80 group-hover:bg-[#22C55E] text-[#22C55E] group-hover:text-[#040E1A] flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </button>

                <Link
                  href="/products"
                  className="text-xs font-mono uppercase tracking-[0.16em] text-white/60 hover:text-[#22C55E] transition-colors inline-flex items-center justify-center sm:justify-end gap-2 py-1"
                >
                  <span>All Products</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Interactive Production Filmstrip Index Rail */}
      {featuredProducts.length > 1 && (
        <div
          aria-label="Product slideshow index"
          className="mt-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-11 gap-1.5"
        >
          {featuredProducts.map((item, idx) => {
            const isCurrent = idx === activeIdx;
            return (
              <button
                key={`rail-${item.id}`}
                type="button"
                onClick={() => navigate(idx)}
                aria-label={`Jump to ${item.name}`}
                aria-current={isCurrent ? 'true' : undefined}
                className={`relative px-2.5 py-2.5 text-left border transition-all duration-250 cursor-pointer overflow-hidden ${
                  isCurrent
                    ? 'bg-white/[0.09] border-[#22C55E]/70 text-white'
                    : 'bg-white/[0.02] border-white/10 text-white/50 hover:bg-white/[0.05] hover:text-white/85'
                }`}
              >
                <span
                  className={`block font-mono text-[9px] tracking-[0.16em] mb-1 ${
                    isCurrent ? 'text-[#22C55E]' : 'text-white/40'
                  }`}
                >
                  {formatIndex(idx)}
                </span>
                <span className="block text-[11px] font-normal truncate">
                  {item.shortName}
                </span>
                {isCurrent && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#22C55E]"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
