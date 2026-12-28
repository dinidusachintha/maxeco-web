'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, PanInfo } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Leaf,
} from 'lucide-react';
import { PRODUCTS, ProductItem } from '@/data/products';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';
import { OptimizedImage } from './OptimizedImage';

const AUTO_SLIDE_MS = 5200;

function getCutoutSrc(imagePath: string): string {
  const match = imagePath.match(/^\/images\/products\/([^/]+)\.(jpg|jpeg|png)$/i);
  if (!match) return imagePath;
  return `/images/products/cutouts/${match[1]}.png`;
}

interface ProductCarouselProps {
  onSelectProduct: (product: ProductItem) => void;
}

export const ProductCarousel: React.FC<ProductCarouselProps> = ({ onSelectProduct }) => {
  const featuredProducts = useMemo(() => PRODUCTS.filter((p) => p.featured), []);
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);

  const current = featuredProducts[activeIdx];
  const shouldAutoAdvance = !isHovered && featuredProducts.length > 1;

  const navigate = useCallback(
    (nextIndex: number) => {
      if (featuredProducts.length === 0) return;
      const wrapped = (nextIndex + featuredProducts.length) % featuredProducts.length;
      setDirection(nextIndex >= activeIdx ? 1 : -1);
      setActiveIdx(wrapped);
    },
    [activeIdx, featuredProducts.length]
  );

  useEffect(() => {
    if (!shouldAutoAdvance) return;
    const id = window.setInterval(() => {
      setDirection(1);
      setActiveIdx((prev) => (prev + 1) % featuredProducts.length);
    }, AUTO_SLIDE_MS);
    return () => window.clearInterval(id);
  }, [shouldAutoAdvance, activeIdx, featuredProducts.length]);

  const handleDragEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (info.offset.x < -55) {
        navigate(activeIdx + 1);
      } else if (info.offset.x > 55) {
        navigate(activeIdx - 1);
      }
    },
    [activeIdx, navigate]
  );

  if (featuredProducts.length === 0 || !current) {
    return null;
  }

  const formatIndex = (idx: number) => (idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`);
  const totalFormatted =
    featuredProducts.length < 10
      ? `0${featuredProducts.length}`
      : `${featuredProducts.length}`;

  const cutoutSrc = getCutoutSrc(current.image);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative overflow-hidden bg-[#0A1018] border border-white/12 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)]"
    >
      {/* Subtle Top Architectural Hairline Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#22C55E]/45 to-transparent z-30"
      />

      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={current.id}
          custom={direction}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.14}
          onDragEnd={handleDragEnd}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.36, ease: ARCHITECTURAL_EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 min-h-[540px] lg:min-h-[600px]"
        >
          {/* LEFT: Luxury Dark Studio Pedestal Stage */}
          <div className="lg:col-span-6 relative overflow-hidden bg-gradient-to-b from-[#101925] via-[#0B121B] to-[#070B11] flex flex-col justify-between p-6 sm:p-8 lg:p-10 min-h-[380px] sm:min-h-[460px] lg:min-h-[600px]">
            {/* Architectural Overhead Spotlight Beam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[85%] h-[78%] rounded-full blur-3xl opacity-55"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 25%, rgba(255, 255, 255, 0.11) 0%, rgba(34, 197, 94, 0.08) 42%, transparent 72%)',
              }}
            />

            {/* Monumental Subtle Background Index Number */}
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: ARCHITECTURAL_EASE }}
              className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-monument text-[170px] sm:text-[230px] lg:text-[260px] leading-none tracking-[-0.06em] text-white/[0.032]"
            >
              {formatIndex(activeIdx)}
            </motion.span>

            {/* Top Studio Stage Stamps */}
            <div className="relative z-20 flex items-center justify-between gap-3">
              <span className="px-3 py-1 bg-white/[0.05] backdrop-blur-md border border-white/12 font-mono text-[10px] sm:text-[11px] tracking-[0.18em] text-white/85">
                {current.code}
              </span>
              {current.isEcoCertified && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#22C55E]/10 border border-[#22C55E]/30 font-mono text-[10px] uppercase tracking-[0.16em] text-[#22C55E]">
                  <Leaf className="w-3 h-3" />
                  Eco-Engineered
                </span>
              )}
            </div>

            {/* Center 3D Levitating Background-Free Product Cutout */}
            <div className="relative z-10 flex-1 flex items-center justify-center my-4 sm:my-6">
              {/* Soft Ambient Rim Behind Product */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-[72%] h-[68%] rounded-full blur-3xl opacity-60"
                style={{
                  background:
                    'radial-gradient(circle at center, rgba(34, 197, 94, 0.16) 0%, rgba(255, 255, 255, 0.04) 48%, transparent 72%)',
                }}
              />

              {/* Dual-Layer Studio Contact Shadow */}
              <motion.div
                aria-hidden="true"
                animate={{ scaleX: [1, 0.92, 1], opacity: [0.85, 0.62, 0.85] }}
                transition={{ repeat: Infinity, duration: 5.2, ease: 'easeInOut' }}
                className="pointer-events-none absolute bottom-1 sm:bottom-2 w-[56%] max-w-[260px] h-7 rounded-full bg-black/90 blur-xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 w-[72%] max-w-[340px] h-4 rounded-full bg-[#22C55E]/10 blur-lg"
              />

              <motion.div
                initial={{
                  opacity: 0,
                  x: direction > 0 ? 54 : -54,
                  scale: 0.9,
                  rotate: direction > 0 ? 2.5 : -2.5,
                }}
                animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
                exit={{
                  opacity: 0,
                  x: direction > 0 ? -48 : 48,
                  scale: 0.92,
                }}
                transition={{ duration: 0.62, ease: ARCHITECTURAL_EASE }}
                className="relative z-10 w-full h-[270px] sm:h-[360px] lg:h-[420px] flex items-center justify-center"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 5.2, ease: 'easeInOut' }}
                  className="w-full h-full flex items-center justify-center"
                >
                  <OptimizedImage
                    src={cutoutSrc}
                    alt={current.name}
                    darkSkeleton
                    wrapperClassName="w-full h-full flex items-center justify-center"
                    className="w-full h-full object-contain drop-shadow-[0_32px_42px_rgba(0,0,0,0.78)]"
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* Bottom Stage Subtle Horizon Pedestal Line & Colour Swatches */}
            <div className="relative z-20 flex items-center justify-between gap-4 pt-3 border-t border-white/10">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 truncate">
                {current.category}
              </span>

              {current.availableColors && current.availableColors.length > 0 ? (
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45 hidden sm:inline">
                    Shades
                  </span>
                  <div className="flex items-center gap-1.5">
                    {current.availableColors.slice(0, 5).map((swatch) => (
                      <span
                        key={swatch.name}
                        title={swatch.name}
                        className="w-3.5 h-3.5 rounded-full border border-white/30"
                        style={{ backgroundColor: swatch.hex }}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                  {current.specs[2]?.value || current.specs[0]?.value}
                </span>
              )}
            </div>
          </div>

          {/* RIGHT: Editorial Specification Column */}
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 xl:p-14 flex flex-col justify-between bg-[#0D141D] lg:border-l border-white/10">
            {/* Top Minimal Header: Category + Subtle Integrated Slide Stepper */}
            <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/10">
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#22C55E]">
                /// {current.category}
              </span>

              {featuredProducts.length > 1 && (
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-white/50 mr-1">
                    <span className="text-white">{formatIndex(activeIdx)}</span> /{' '}
                    {totalFormatted}
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate(activeIdx - 1)}
                    aria-label="Previous product"
                    className="w-8 h-8 border border-white/12 hover:border-[#22C55E] hover:bg-[#22C55E] text-white/75 hover:text-[#040E1A] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(activeIdx + 1)}
                    aria-label="Next product"
                    className="w-8 h-8 border border-white/12 hover:border-[#22C55E] hover:bg-[#22C55E] text-white/75 hover:text-[#040E1A] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Main Animated Editorial Details */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.08, ease: ARCHITECTURAL_EASE }}
              className="py-7 sm:py-8 space-y-6 flex-1 flex flex-col justify-center"
            >
              <div className="space-y-2">
                <h3 className="text-3xl sm:text-4xl xl:text-[42px] font-normal tracking-[-0.03em] leading-[1.08] text-white">
                  {current.name}
                </h3>
                <p className="font-editorial italic text-xl sm:text-2xl text-white/60">
                  {current.tagline}
                </p>
              </div>

              <p className="text-sm sm:text-[15px] text-white/70 leading-relaxed font-light">
                {current.description}
              </p>

              {/* Architectural Hairline Key Specs Grid */}
              {current.specs.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 border-y border-white/10">
                  {current.specs.slice(0, 3).map((spec) => (
                    <div key={spec.label}>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                        {spec.label}
                      </span>
                      <span className="block text-[13.5px] sm:text-sm text-white/95 mt-1 font-normal">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Highlights */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                {current.benefits.slice(0, 4).map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-[13px] sm:text-[13.5px] text-white/82 font-light leading-snug"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Bottom Actions */}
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
        </motion.div>
      </AnimatePresence>

      {/* Ultra-Minimalist Segmented Auto-Play Progress Timeline Along Bottom Edge */}
      {featuredProducts.length > 1 && (
        <div
          role="tablist"
          aria-label="Signature product slides"
          className="grid gap-1 px-3 py-2.5 bg-[#070C12] border-t border-white/10"
          style={{
            gridTemplateColumns: `repeat(${featuredProducts.length}, minmax(0, 1fr))`,
          }}
        >
          {featuredProducts.map((item, idx) => {
            const isCurrent = idx === activeIdx;
            const isPast = idx < activeIdx;
            return (
              <button
                key={`seg-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Show ${item.name}`}
                onClick={() => navigate(idx)}
                className="group relative h-3 flex items-center cursor-pointer focus-visible:outline-1 focus-visible:outline-[#22C55E]"
              >
                <span className="w-full h-[2px] bg-white/15 group-hover:bg-white/35 overflow-hidden relative transition-colors">
                  {isPast && (
                    <span className="absolute inset-0 bg-[#22C55E]/55" />
                  )}
                  {isCurrent && shouldAutoAdvance && (
                    <motion.span
                      key={`fill-${item.id}-${activeIdx}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: AUTO_SLIDE_MS / 1000, ease: 'linear' }}
                      style={{ transformOrigin: 'left center' }}
                      className="absolute inset-0 bg-[#22C55E]"
                    />
                  )}
                  {isCurrent && !shouldAutoAdvance && (
                    <span className="absolute inset-0 bg-[#22C55E]" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
