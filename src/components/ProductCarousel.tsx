'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Leaf,
  Sparkles,
} from 'lucide-react';
import { PRODUCTS, ProductItem } from '@/data/products';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';
import { OptimizedImage } from './OptimizedImage';

const AUTO_SLIDE_MS = 5400;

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

  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  // Smooth multi-plane parallax float as user scrolls through the hero slider
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const cardParallaxY = useTransform(scrollYProgress, [0, 1], ['18px', '-18px']);
  const productParallaxY = useTransform(scrollYProgress, [0, 1], ['34px', '-34px']);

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

  const handleTouchStart = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (t) {
      touchStartRef.current = { x: t.clientX, y: t.clientY };
    }
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      const t = e.changedTouches[0];
      if (!start || !t) return;
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      // Only trigger slide change on clear horizontal swipe — never hijack vertical scroll!
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) {
          navigate(activeIdx + 1);
        } else {
          navigate(activeIdx - 1);
        }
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
  const packagingSpec =
    current.specs.find((s) => s.label.toLowerCase().includes('pack'))?.value ||
    current.specs[2]?.value ||
    'Commercial Pack';
  const quickBenefit = current.benefits[0] || current.tagline;

  return (
    <div
      ref={stageRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full min-h-[600px] sm:min-h-[650px] lg:min-h-[700px] overflow-hidden bg-[#060B11] border-y border-white/10 flex flex-col justify-between"
    >
      {/* LAYER 0: Full-Width Dark Textured Architectural Backdrop with Parallax */}
      <motion.div
        style={{ y: bgParallaxY }}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-12 inset-x-0 z-0 will-change-transform"
      >
        <img
          src="/images/hero-site-bg.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center opacity-[0.24] brightness-[0.55] contrast-[1.15] scale-105"
        />
        {/* Deep obsidian textured vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(80% 85% at 68% 48%, rgba(22, 163, 74, 0.14) 0%, rgba(11, 15, 20, 0.72) 52%, rgba(6, 11, 17, 0.96) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F14] via-transparent to-[#0B0F14]" />
      </motion.div>

      {/* Subtle Ambient Architectural Light Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[12%] -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-[120px] opacity-35 z-0"
        style={{
          background:
            'radial-gradient(circle, rgba(34, 197, 94, 0.32) 0%, rgba(16, 185, 129, 0.08) 45%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[8%] w-[380px] h-[380px] rounded-full blur-[110px] opacity-25 z-0"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 255, 255, 0.12) 0%, transparent 70%)',
        }}
      />

      {/* MAIN FLOATING HERO SLIDER STAGE */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative z-10 flex-1 flex items-center w-full max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 touch-pan-y"
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-8 sm:gap-10 lg:gap-8"
          >
            {/* LEFT: Frosted-Glass Glassmorphism Card (Fades Up First) */}
            <motion.div
              style={{ y: cardParallaxY }}
              className="lg:col-span-5 order-2 lg:order-1 will-change-transform"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.52, ease: ARCHITECTURAL_EASE }}
                className="relative rounded-3xl p-7 sm:p-9 lg:p-10 bg-white/[0.065] backdrop-blur-2xl border border-white/18 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.22)] space-y-6"
              >
                {/* Top Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#4ADE80]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] shadow-[0_0_10px_#22C55E]" />
                    {current.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/[0.08] border border-white/12 font-mono text-[10px] tracking-[0.16em] text-white/80">
                    {current.code}
                  </span>
                </div>

                {/* Product Title + Quick 1-Line Benefit */}
                <div className="space-y-3">
                  <h3 className="text-3xl sm:text-4xl xl:text-[42px] font-medium tracking-[-0.03em] leading-[1.08] text-white">
                    {current.name}
                  </h3>
                  <p className="flex items-start gap-2 text-sm sm:text-[15px] text-white/75 leading-relaxed font-light">
                    <Sparkles className="w-4 h-4 text-[#22C55E] shrink-0 mt-1" />
                    <span>{quickBenefit}</span>
                  </p>
                </div>

                {/* Price & Pack Strip */}
                <div className="py-4 border-y border-white/12 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                      {current.price ? 'Retail / Trade Price' : 'Commercial Supply'}
                    </span>
                    <p className="text-xl sm:text-2xl font-light text-white tracking-tight mt-0.5">
                      {current.price || 'Request Trade Price'}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                      Pack Size
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4ADE80] mt-0.5">
                      {current.isEcoCertified && <Leaf className="w-3.5 h-3.5" />}
                      {packagingSpec}
                    </span>
                  </div>
                </div>

                {/* Glowing Primary CTA Button + Secondary Action */}
                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(current)}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-[#040E1A] hover:text-white text-sm font-semibold tracking-tight transition-all duration-300 shadow-[0_0_32px_rgba(34,197,94,0.48)] hover:shadow-[0_0_46px_rgba(34,197,94,0.75)] cursor-pointer group"
                  >
                    <span>Explore Specs</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <Link
                    href={`/contact?product=${encodeURIComponent(current.name)}`}
                    className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 text-white text-sm font-medium transition-colors"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#4ADE80]" />
                  </Link>
                </div>
              </motion.div>
            </motion.div>

            {/* RIGHT / CENTER-RIGHT: Crisp Floating Transparent Product Cutout (Glides In Slightly Delayed) */}
            <motion.div
              style={{ y: productParallaxY }}
              className="lg:col-span-7 order-1 lg:order-2 relative flex items-center justify-center lg:pl-8 min-h-[300px] sm:min-h-[400px] lg:min-h-[490px] will-change-transform"
            >
              {/* Subtle Monumental Background Slide Number */}
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: ARCHITECTURAL_EASE }}
                className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-monument text-[180px] sm:text-[250px] lg:text-[310px] leading-none tracking-[-0.06em] text-white/[0.03]"
              >
                {formatIndex(activeIdx)}
              </motion.span>

              {/* Soft Backlit Rim Halo behind Floating Bag */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-[68%] h-[68%] rounded-full blur-3xl opacity-65"
                style={{
                  background:
                    'radial-gradient(circle at center, rgba(34, 197, 94, 0.2) 0%, rgba(255, 255, 255, 0.06) 46%, transparent 74%)',
                }}
              />

              {/* Synced Levitating Floor Contact Shadow */}
              <motion.div
                aria-hidden="true"
                animate={{ scaleX: [1, 0.88, 1], opacity: [0.85, 0.55, 0.85] }}
                transition={{ repeat: Infinity, duration: 5.4, ease: 'easeInOut' }}
                className="pointer-events-none absolute bottom-1 sm:bottom-3 w-[52%] max-w-[300px] h-8 rounded-full bg-black/90 blur-xl"
              />

              {/* Delayed Product Glide Entrance + Continuous Smooth Levitation Float */}
              <motion.div
                initial={{
                  opacity: 0,
                  x: direction > 0 ? 78 : -78,
                  y: 20,
                  scale: 0.91,
                  rotate: direction > 0 ? 3 : -3,
                }}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
                exit={{
                  opacity: 0,
                  x: direction > 0 ? -56 : 56,
                  scale: 0.92,
                }}
                transition={{
                  duration: 0.7,
                  delay: 0.16,
                  ease: ARCHITECTURAL_EASE,
                }}
                className="relative z-10 w-full h-[290px] sm:h-[390px] lg:h-[470px] flex items-center justify-center"
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 5.4, ease: 'easeInOut' }}
                  className="w-full h-full flex items-center justify-center"
                >
                  <OptimizedImage
                    src={cutoutSrc}
                    alt={current.name}
                    darkSkeleton
                    wrapperClassName="w-full h-full flex items-center justify-center"
                    className="w-full h-full object-contain drop-shadow-[0_34px_48px_rgba(0,0,0,0.85)]"
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* BOTTOM FLOATING MINIMALIST NAVIGATION & SEGMENTED AUTO-PLAY TIMELINE */}
      {featuredProducts.length > 1 && (
        <div className="relative z-20 max-w-[1440px] w-full mx-auto px-5 sm:px-10 lg:px-14 pb-6 sm:pb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Segmented Glass Progress Timeline */}
          <div
            role="tablist"
            aria-label="Signature product slides"
            className="flex-1 grid gap-1.5 max-w-2xl"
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
                  className="group relative h-5 flex items-center cursor-pointer focus-visible:outline-1 focus-visible:outline-[#22C55E]"
                >
                  <span className="w-full h-[2.5px] rounded-full bg-white/15 group-hover:bg-white/35 overflow-hidden relative transition-colors">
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
                        className="absolute inset-0 bg-[#22C55E] shadow-[0_0_10px_#22C55E]"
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

          {/* Frosted Glass Slide Counter + Prev/Next Controls */}
          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
            <span className="font-mono text-xs tracking-[0.18em] text-white/55">
              <span className="text-white">{formatIndex(activeIdx)}</span> /{' '}
              {totalFormatted}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate(activeIdx - 1)}
                aria-label="Previous product"
                className="w-10 h-10 rounded-full bg-white/[0.06] hover:bg-[#22C55E] backdrop-blur-md border border-white/15 hover:border-[#22C55E] text-white hover:text-[#040E1A] flex items-center justify-center transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate(activeIdx + 1)}
                aria-label="Next product"
                className="w-10 h-10 rounded-full bg-white/[0.06] hover:bg-[#22C55E] backdrop-blur-md border border-white/15 hover:border-[#22C55E] text-white hover:text-[#040E1A] flex items-center justify-center transition-all cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
