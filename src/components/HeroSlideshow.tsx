'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

export const HeroSlideshow: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Layered 3D depth parallax speeds as user scrolls
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '26%']);
  const fgY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);

  const marqueeItems =
    PRODUCTS.length > 0
      ? PRODUCTS.map((p) => p.name)
      : [
          'TileFix Tile Adhesive',
          'HighBond Tile Adhesive',
          'PlastMix 40',
          'Paint Guard Premio',
          'GLORY TITA-CEMENT',
          'BlockWork Mason Mortar',
          'DOLOMITE 30',
          'Calcium Carbonate',
        ];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#040E1A]"
      aria-label="Maxeco Monumental Hero Showcase"
    >
      {/* LAYER 0: Cinematic Twilight Architectural Backdrop */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <motion.img
          src="/images/hero-cinematic-bg.jpg"
          alt="Luxury concrete and glass residence illuminated at twilight"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          initial={{ scale: 1.07, opacity: 0.7 }}
          animate={{ scale: 1.0, opacity: 1 }}
          transition={{ duration: 1.4, ease: ARCHITECTURAL_EASE }}
          className="w-full h-full object-cover object-center"
        />
        {/* Deep Twilight Vignette for High Contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#040E1A]/70 via-[#07172B]/22 to-[#040E1A]/92" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#040E1A]/55 via-transparent to-[#040E1A]/45" />
      </motion.div>

      {/* MAIN MONUMENTAL 3D DEPTH STAGE */}
      <div className="relative flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-8 pt-28 sm:pt-32 pb-8 sm:pb-12 flex flex-col justify-end">
        {/* LAYER 1 (z-10): Giant Edge-to-Edge Monumental Display Word BEHIND Products */}
        <motion.div
          style={{ y: textY }}
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-[15%] sm:top-[13%] lg:top-[11%] z-10 flex justify-center overflow-hidden px-2 will-change-transform"
        >
          <motion.span
            initial={{ opacity: 0, y: 54, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, ease: ARCHITECTURAL_EASE }}
            className="font-monument uppercase text-[24vw] sm:text-[22vw] lg:text-[20vw] xl:text-[275px] leading-[0.82] tracking-[-0.04em] bg-gradient-to-b from-[#F5F7F2] via-[#E5ECE7]/88 to-[#CBD5E1]/22 bg-clip-text text-transparent drop-shadow-[0_12px_36px_rgba(4,14,26,0.45)]"
          >
            BUILD
          </motion.span>
        </motion.div>

        {/* LAYER 2 (z-20): Foreground Sculptural Product Cutout OVERLAPPING Giant Letters */}
        <motion.div
          style={{ y: fgY }}
          className="relative z-20 mx-auto w-full flex flex-col items-center justify-end mt-16 sm:mt-24 lg:mt-20 mb-6 sm:mb-4 lg:mb-2 will-change-transform"
        >
          {/* Realistic Ground Contact Shadow on Twilight Stone Courtyard */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 sm:-bottom-5 w-[78%] sm:w-[54%] max-w-[660px] h-12 sm:h-16 rounded-full bg-black/80 blur-2xl"
          />

          <motion.img
            src="/images/hero-products-cutout.png"
            alt="Maxeco architectural dry-mix bags, porcelain & granite slabs, dolomite minerals, and master trowel"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            initial={{ opacity: 0, y: 42, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.0, delay: 0.16, ease: ARCHITECTURAL_EASE }}
            className="relative z-10 w-[90vw] sm:w-[70vw] md:w-[58vw] lg:w-[46vw] max-w-[700px] h-auto object-contain drop-shadow-[0_26px_38px_rgba(0,0,0,0.85)]"
          />
        </motion.div>

        {/* LAYER 3 (z-30): Bottom-Left Frosted Dark Glass CTA Box + Bottom-Right Scroll Cue */}
        <div className="relative z-30 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-5 lg:absolute lg:inset-x-8 lg:bottom-8">
          {/* Bottom-Left Compact Frosted CTA Card (Reference Style) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.34, ease: ARCHITECTURAL_EASE }}
            className="w-full sm:w-[310px] md:w-[330px] p-5 sm:p-6 rounded-2xl bg-[#07172B]/76 backdrop-blur-xl border border-white/15 shadow-[0_24px_56px_-18px_rgba(0,0,0,0.7)] space-y-4"
          >
            <div className="space-y-1.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#4ADE80]">
                Luxurious Ecological Solutions
              </p>
              <h1 className="text-lg sm:text-[21px] font-medium leading-snug text-white">
                Specify Maxeco for your next project.
              </h1>
            </div>

            <Link
              href="/products"
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-medium transition-colors duration-250 group"
            >
              <span>Explore Products</span>
              <span className="w-7 h-7 rounded-md border border-white/35 bg-white/10 flex items-center justify-center transition-transform duration-250 group-hover:translate-x-0.5">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </motion.div>

          {/* Bottom-Right Subtle Secondary Link & Scroll Cue */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.42, ease: ARCHITECTURAL_EASE }}
            className="hidden sm:flex items-center gap-4"
          >
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-xs font-mono uppercase tracking-[0.14em] transition-colors"
            >
              Start a Project →
            </Link>
            <a
              href="#overview"
              aria-label="Scroll to overview"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#16A34A] backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-colors"
            >
              <motion.span
                animate={{ y: [0, 3, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              >
                <ArrowDown className="w-4 h-4" />
              </motion.span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Live Product Portfolio Marquee Ribbon */}
      <div className="relative z-30 border-t border-white/12 bg-[#040E1A]/90 backdrop-blur-md py-3.5 overflow-hidden">
        <div className="animate-marquee items-center gap-8 text-xs font-mono uppercase tracking-[0.18em] text-white/75">
          {[...marqueeItems, ...marqueeItems].map((name, i) => (
            <span key={`${name}-${i}`} className="inline-flex items-center gap-8 shrink-0">
              <span className="hover:text-[#4ADE80] transition-colors">{name}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
