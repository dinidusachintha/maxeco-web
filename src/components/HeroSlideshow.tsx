'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

export const HeroSlideshow: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Layered 3D depth parallax speeds as user scrolls
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '24%']);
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
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#060B11]"
      aria-label="Maxeco Monumental Hero Showcase"
    >
      {/* LAYER 0 (z-0): Twilight Concrete & Stone Construction Site Backdrop */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <motion.img
          src="/images/hero-site-bg.jpg"
          alt="Modern concrete and stone residence illuminated at twilight"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          initial={{ scale: 1.06, opacity: 0.72 }}
          animate={{ scale: 1.0, opacity: 1 }}
          transition={{ duration: 1.35, ease: ARCHITECTURAL_EASE }}
          className="w-full h-full object-cover object-center brightness-[0.52] contrast-[1.08]"
        />
        {/* Deepened Twilight Depth Vignette to Keep Focus on Foreground Products */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#060B11]/80 via-[#060B11]/48 to-[#060B11]/94"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#060B11]/65 via-[#060B11]/20 to-[#060B11]/65"
        />
      </motion.div>

      {/* LAYER 1.5 (z-15): Subtle Volumetric Ground Mist & Soft Warm Rim Behind Products */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] z-[15] overflow-hidden"
      >
        {/* Restrained warm backlight rim so products separate cleanly from dark backdrop */}
        <div
          className="absolute inset-x-0 bottom-[14%] mx-auto w-[80%] max-w-[900px] h-[58%] rounded-full blur-3xl opacity-22"
          style={{
            background:
              'radial-gradient(ellipse at 50% 60%, rgba(242, 184, 102, 0.28) 0%, rgba(180, 110, 44, 0.1) 48%, transparent 78%)',
          }}
        />

        {/* Subtle Drifting Volumetric Mist Layer */}
        <div className="absolute inset-x-0 bottom-0 h-[72%] opacity-25 mix-blend-screen">
          <div className="flex w-[200%] h-full animate-mist-slow">
            <img
              src="/images/hero-mist.png"
              alt=""
              decoding="async"
              className="w-1/2 h-full object-cover object-bottom"
            />
            <img
              src="/images/hero-mist.png"
              alt=""
              decoding="async"
              className="w-1/2 h-full object-cover object-bottom"
            />
          </div>
        </div>
      </div>

      {/* MAIN MONUMENTAL 3D DEPTH STAGE */}
      <div className="relative flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-8 pt-28 sm:pt-32 pb-8 sm:pb-12 flex flex-col justify-end">
        <h1 className="sr-only">
          Maxeco Minerals and Coatings — Luxurious Ecological Building Solutions
        </h1>

        {/* LAYER 1 (z-10): Giant Edge-to-Edge Monumental Display Word BEHIND Products & Mist */}
        <motion.div
          style={{ y: textY }}
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-[15%] sm:top-[13%] lg:top-[11%] z-10 flex justify-center overflow-hidden px-2 will-change-transform"
        >
          <motion.span
            initial={{ opacity: 0, y: 54, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, ease: ARCHITECTURAL_EASE }}
            className="font-monument uppercase text-[24vw] sm:text-[22vw] lg:text-[20vw] xl:text-[275px] leading-[0.82] tracking-[-0.04em] bg-gradient-to-b from-[#F5EFE6]/95 via-[#E8DFD1]/82 to-[#C8B9A6]/18 bg-clip-text text-transparent drop-shadow-[0_14px_38px_rgba(4,10,18,0.55)]"
          >
            BUILD
          </motion.span>
        </motion.div>

        {/* LAYER 2 (z-20): Foreground Sculptural Products Color-Synced to Twilight Site */}
        <motion.div
          style={{ y: fgY }}
          className="relative z-20 mx-auto w-full flex-1 flex flex-col items-center justify-center pt-10 sm:pt-14 pb-4 will-change-transform"
        >
          {/* Crisp Backlit Rim Separation behind product silhouette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-12 sm:bottom-16 w-[62%] sm:w-[44%] max-w-[580px] h-36 sm:h-48 rounded-full blur-3xl opacity-30"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(255, 224, 178, 0.28) 0%, rgba(16, 28, 42, 0.08) 60%, transparent 80%)',
            }}
          />

          {/* Tight Core Contact Shadow on Wet Ground */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 sm:bottom-7 w-[72%] sm:w-[50%] max-w-[660px] h-10 sm:h-12 rounded-full bg-black/95 blur-xl"
          />
          {/* Wider Ambient Dispersed Ground Shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 sm:bottom-4 w-[86%] sm:w-[62%] max-w-[780px] h-16 sm:h-20 rounded-full bg-[#04080E]/90 blur-2xl"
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
            className="relative z-10 w-[94vw] sm:w-[76vw] md:w-[64vw] lg:w-[54vw] max-w-[820px] h-auto object-contain brightness-[1.03] contrast-[1.08] saturate-[1.04] drop-shadow-[0_30px_44px_rgba(0,0,0,0.96)]"
          />
        </motion.div>

        {/* LAYER 3 (z-30): Bottom-Right Secondary Link & Mobile-Friendly Scroll Cue */}
        <div className="relative z-30 w-full flex items-end justify-between sm:justify-end lg:absolute lg:inset-x-8 lg:bottom-8 pt-2 sm:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.42, ease: ARCHITECTURAL_EASE }}
            className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-3 sm:gap-4"
          >
            <Link
              href="/contact"
              className="px-4 sm:px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-[11px] sm:text-xs font-mono uppercase tracking-[0.14em] transition-colors"
            >
              Start a Project →
            </Link>
            <a
              href="#overview"
              aria-label="Scroll to overview"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#16A34A] backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-colors shrink-0"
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

      {/* LAYER 2.5 (z-25): Delicate Low-Lying Ground Mist Veil IN FRONT of Product Base */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-10 h-[28%] sm:h-[32%] z-[25] overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 48%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage:
            'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 48%, rgba(0,0,0,0) 100%)',
        }}
      >
        <div className="flex w-[200%] h-full animate-mist-reverse opacity-28 mix-blend-screen">
          <img
            src="/images/hero-mist.png"
            alt=""
            decoding="async"
            className="w-1/2 h-full object-cover object-bottom"
          />
          <img
            src="/images/hero-mist.png"
            alt=""
            decoding="async"
            className="w-1/2 h-full object-cover object-bottom"
          />
        </div>
      </div>

      {/* Bottom Live Product Portfolio Marquee Ribbon */}
      <div className="relative z-30 border-t border-white/12 bg-[#060B11]/90 backdrop-blur-md py-3.5 overflow-hidden">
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
