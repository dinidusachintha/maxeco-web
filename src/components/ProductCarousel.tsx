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
  ArrowRight,
  ArrowUpRight,
  Leaf,
  Sparkles,
} from 'lucide-react';
import { PRODUCTS, ProductItem } from '@/data/products';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';
import { OptimizedImage } from './OptimizedImage';

const AUTO_SLIDE_MS = 5400;

interface ProductCarouselProps {
  onSelectProduct: (product: ProductItem) => void;
}

export const ProductCarousel: React.FC<ProductCarouselProps> = React.memo(({ onSelectProduct }) => {
  const featuredProducts = useMemo(() => PRODUCTS.filter((p) => p.featured), []);
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setIsDesktop(mqDesktop.matches);
      setPrefersReducedMotion(mqMotion.matches);
    };
    update();
    mqDesktop.addEventListener('change', update);
    mqMotion.addEventListener('change', update);
    return () => {
      mqDesktop.removeEventListener('change', update);
      mqMotion.removeEventListener('change', update);
    };
  }, []);

  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  // Smooth multi-plane parallax float across desktop, tablet & mobile (scaled responsively)
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const cardParallaxDesktopY = useTransform(scrollYProgress, [0, 1], ['18px', '-18px']);
  const cardParallaxMobileY = useTransform(scrollYProgress, [0, 1], ['10px', '-10px']);
  const productParallaxDesktopY = useTransform(scrollYProgress, [0, 1], ['32px', '-32px']);
  const productParallaxMobileY = useTransform(scrollYProgress, [0, 1], ['18px', '-18px']);
  const cardParallaxY = isDesktop ? cardParallaxDesktopY : cardParallaxMobileY;
  const productParallaxY = isDesktop ? productParallaxDesktopY : productParallaxMobileY;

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
      className="relative w-full min-h-[560px] sm:min-h-[620px] lg:min-h-[680px] overflow-hidden bg-[#080808] border-y border-white/10 flex items-center"
    >
      {/* LAYER 0: Full-Width Dark Textured Architectural Backdrop with Parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgParallaxY }}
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
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(80% 85% at 68% 48%, rgba(255, 107, 0, 0.14) 0%, rgba(12, 12, 12, 0.74) 52%, rgba(8, 8, 8, 0.96) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-transparent to-[#080808]" />
      </motion.div>

      {/* Subtle Ambient Architectural Light Orbs (Desktop GPU only) */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute top-1/2 right-[12%] -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-[120px] opacity-30 z-0"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 214, 0, 0.28) 0%, rgba(255, 107, 0, 0.12) 45%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute bottom-0 left-[8%] w-[380px] h-[380px] rounded-full blur-[110px] opacity-25 z-0"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 255, 255, 0.12) 0%, transparent 70%)',
        }}
      />

      {/* MAIN FLOATING HERO SLIDER STAGE */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 py-12 sm:py-16 lg:py-20 touch-pan-y"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-7 sm:gap-10">
          {/* LEFT: Frosted-Glass Glassmorphism Card (Auto-Sliding Per Solution) */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: cardParallaxY }}
            className="lg:col-span-5 order-2 lg:order-1 will-change-transform"
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
                className="relative rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 bg-white/[0.065] backdrop-blur-md lg:backdrop-blur-2xl border border-white/18 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.2)] space-y-5 sm:space-y-6"
              >
                {/* Top Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#FFD600]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] shadow-[0_0_10px_#FF6B00]" />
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
                  <p className="flex items-start gap-2 text-sm sm:text-[15px] text-[#A5A5A5] leading-relaxed font-light">
                    <Sparkles className="w-4 h-4 text-[#FFD600] shrink-0 mt-1" />
                    <span>{quickBenefit}</span>
                  </p>
                </div>

                {/* Price & Pack Strip */}
                <div className="py-4 border-y border-white/12 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A5A5]">
                      {current.price ? 'Retail / Trade Price' : 'Commercial Supply'}
                    </span>
                    <p className="text-xl sm:text-2xl font-light text-white tracking-tight mt-0.5">
                      {current.price || 'Request Trade Price'}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A5A5]">
                      Pack Size
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FFD600] mt-0.5">
                      {current.isEcoCertified && <Leaf className="w-3.5 h-3.5 text-[#FF6B00]" />}
                      {packagingSpec}
                    </span>
                  </div>
                </div>

                {/* Glowing Primary CTA Button + Secondary Action (Compact on Mobile, Full on Desktop) */}
                <div className="flex flex-row flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(current)}
                    className="min-h-[38px] sm:min-h-[48px] inline-flex items-center justify-center gap-2 sm:gap-2.5 px-4 py-2 sm:px-7 sm:py-3.5 rounded-full bg-[#FFD600] hover:bg-[#FF6B00] active:scale-[0.98] text-[#080808] hover:text-white text-xs sm:text-sm font-semibold tracking-tight transition-all duration-300 glow-yellow-btn cursor-pointer group"
                  >
                    <span>Explore Specs</span>
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <Link
                    href={`/contact?product=${encodeURIComponent(current.name)}`}
                    className="min-h-[38px] sm:min-h-[48px] inline-flex items-center justify-center gap-1.5 px-4 py-2 sm:px-5 sm:py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.14] active:scale-[0.98] border border-white/15 text-white text-xs sm:text-sm font-medium transition-colors"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FFD600]" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* RIGHT: Crisp Floating Background-Free Tiling Kit Showcase */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: productParallaxY }}
            className="lg:col-span-7 order-1 lg:order-2 relative flex items-center justify-center lg:pl-6 will-change-transform"
          >
            {/* Soft Studio Rim Backlight behind Floating Kit (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute w-[84%] h-[78%] rounded-full blur-3xl opacity-50"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(255, 214, 0, 0.16) 0%, rgba(255, 107, 0, 0.08) 46%, transparent 74%)',
              }}
            />

            {/* Ground Contact Shadow (Static on Mobile to Save GPU) */}
            <motion.div
              aria-hidden="true"
              animate={
                isDesktop
                  ? { scaleX: [1, 0.92, 1], opacity: [0.85, 0.6, 0.85] }
                  : undefined
              }
              transition={{ repeat: Infinity, duration: 5.6, ease: 'easeInOut' }}
              className="pointer-events-none absolute bottom-1 sm:bottom-2 w-[78%] max-w-[600px] h-7 sm:h-10 rounded-full bg-black/90 blur-xl"
            />

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.68, delay: 0.1, ease: ARCHITECTURAL_EASE }}
              className="relative z-10 w-full max-w-[740px]"
            >
              <motion.div
                animate={isDesktop ? { y: [0, -8, 0] } : undefined}
                transition={{ repeat: Infinity, duration: 5.6, ease: 'easeInOut' }}
                className="w-full flex items-center justify-center"
              >
                <OptimizedImage
                  src="/images/signature-tiling-kit.webp"
                  alt="Professional tile adhesive bag, large-format porcelain slabs, leveling clips, notched trowel, rubber mallet, and spirit level"
                  darkSkeleton
                  wrapperClassName="w-full flex items-center justify-center"
                  className="w-full h-auto object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.85)]"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
});

ProductCarousel.displayName = 'ProductCarousel';
