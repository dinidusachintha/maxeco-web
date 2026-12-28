'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_SLIDES } from '@/data/company';
import { PRODUCTS } from '@/data/products';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

const SLIDE_DURATION_MS = 6500;

export const HeroSlideshow: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const activeSlide = HERO_SLIDES[currentIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [currentIndex]);

  const goTo = (index: number) => {
    setCurrentIndex((index + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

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
      className="relative min-h-[100svh] pt-24 sm:pt-32 flex flex-col justify-between overflow-hidden bg-[#07172B]"
      aria-label="Architectural Showcase Slideshow"
    >
      {/* Full-Bleed Architectural Background with Ken Burns Zoom */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.0 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.1, ease: 'easeInOut' },
            scale: { duration: 7.2, ease: 'easeOut' },
          }}
          className="absolute inset-0 z-0"
        >
          <img
            src={activeSlide.image}
            alt={`${activeSlide.headline} ${activeSlide.accentWord}`}
            loading="eager"
            decoding="async"
            fetchPriority={currentIndex === 0 ? 'high' : 'auto'}
            className="w-full h-full object-cover"
          />
          {/* Deep Executive Midnight Navy Readability Veil */}
          <div className="absolute inset-0 bg-[#07172B]/72" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040E1A] via-[#07172B]/30 to-[#040E1A]/45" />
        </motion.div>
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex items-center max-w-7xl mx-auto w-full px-4 sm:px-8 py-10 sm:py-16">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
                className="space-y-5 sm:space-y-6"
              >
                <motion.div
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: ARCHITECTURAL_EASE }}
                  className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[#E2F6EA] text-[10px] sm:text-xs font-mono uppercase tracking-[0.16em] max-w-full"
                >
                  <span className="w-2 h-2 rounded-full bg-[#22C55E] shrink-0" />
                  <span className="truncate">{activeSlide.eyebrow}</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 28, clipPath: 'inset(0% 0% 100% 0%)' }}
                  animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
                  transition={{ duration: 0.78, delay: 0.08, ease: ARCHITECTURAL_EASE }}
                  className="text-[38px] sm:text-6xl lg:text-[76px] font-light tracking-[-0.03em] leading-[1.03] text-white"
                >
                  <span className="block">{activeSlide.headline}</span>
                  <span className="font-editorial italic font-normal text-[#4ADE80] block mt-1">
                    {activeSlide.accentWord}
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.16, ease: ARCHITECTURAL_EASE }}
                  className="text-[15px] sm:text-lg text-white/80 max-w-xl leading-relaxed font-light"
                >
                  {activeSlide.subheadline}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.24, ease: ARCHITECTURAL_EASE }}
                  className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2"
                >
                  <Link
                    href={activeSlide.ctaTo}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#16A34A] hover:bg-white hover:text-[#07172B] text-white text-sm font-medium tracking-[0.02em] transition-colors duration-250 group"
                  >
                    <span>{activeSlide.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>

                  <Link
                    href={activeSlide.secondaryTo}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-sm font-medium transition-colors duration-250"
                  >
                    <span>{activeSlide.secondaryLabel}</span>
                  </Link>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Vertical Editorial Scroll Cue (Desktop) */}
          <div className="hidden lg:flex lg:col-span-3 justify-end">
            <a
              href="#overview"
              className="inline-flex flex-col items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-white/65 hover:text-[#4ADE80] transition-colors"
            >
              <span className="[writing-mode:vertical-rl]">Explore</span>
              <span className="w-[1px] h-10 bg-white/25" />
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              >
                <ArrowDown className="w-4 h-4" />
              </motion.span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Slide Progress Rail + Live Product Marquee Ribbon */}
      <div className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 pb-6 sm:pb-8">
          <div className="grid grid-cols-3 gap-3 sm:gap-6 max-w-2xl">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  className="text-left group cursor-pointer focus:outline-none"
                >
                  <div className="h-[2.5px] w-full bg-white/20 overflow-hidden rounded-full mb-2.5">
                    {active && (
                      <motion.div
                        key={slide.id}
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{
                          duration: SLIDE_DURATION_MS / 1000,
                          ease: 'linear',
                        }}
                        className="h-full bg-[#22C55E]"
                      />
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-mono text-[11px] ${
                        active ? 'text-[#4ADE80]' : 'text-white/45 group-hover:text-white/80'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`text-xs truncate transition-colors ${
                        active ? 'text-white font-medium' : 'text-white/55 group-hover:text-white/85'
                      }`}
                    >
                      {slide.accentWord}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Continuous Product Portfolio Marquee */}
        <div className="border-t border-white/12 bg-[#040E1A]/85 backdrop-blur-md py-3.5 overflow-hidden">
          <div className="animate-marquee items-center gap-8 text-xs font-mono uppercase tracking-[0.18em] text-white/75">
            {[...marqueeItems, ...marqueeItems].map((name, i) => (
              <span key={`${name}-${i}`} className="inline-flex items-center gap-8 shrink-0">
                <span className="hover:text-[#4ADE80] transition-colors">{name}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
