'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_SLIDES } from '@/data/company';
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

  return (
    <section
      className="relative min-h-[100svh] sm:min-h-[94vh] lg:min-h-[98vh] pt-24 sm:pt-32 flex items-center overflow-hidden bg-[#181A16]"
      aria-label="Maxeco Showcase Slideshow"
    >
      {/* Animated Background Photo Layer with Ken Burns Zoom */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0, scale: 1.09 }}
          animate={{ opacity: 1, scale: 1.0 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.15, ease: 'easeInOut' },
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
          {/* Original architectural readability gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#141612]/88 via-[#181A16]/55 to-[#181A16]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141612]/82 via-transparent to-[#141612]/35" />
        </motion.div>
      </AnimatePresence>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-8 py-10 sm:py-20">
        <div className="max-w-3xl">
          {/* Editorial Typography with Masked Curtain Landing Animation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.55, ease: ARCHITECTURAL_EASE }}
              className="space-y-5 sm:space-y-6"
            >
              {/* Eyebrow Badge */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, ease: ARCHITECTURAL_EASE }}
                className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/12 backdrop-blur-xl border border-white/20 text-[#E5F2D2] text-[10px] sm:text-xs font-mono uppercase tracking-[0.12em] sm:tracking-[0.18em] max-w-full"
              >
                <span className="w-2 h-2 rounded-full bg-[#8BC04A] animate-pulse shrink-0" />
                <span className="truncate">{activeSlide.eyebrow}</span>
              </motion.div>

              {/* Display Headline — Masked Curtain Reveal */}
              <motion.h1
                initial={{ opacity: 0, y: 28, clipPath: 'inset(0% 0% 100% 0%)' }}
                animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
                transition={{ duration: 0.82, delay: 0.08, ease: ARCHITECTURAL_EASE }}
                className="text-[34px] sm:text-5xl md:text-6xl lg:text-[68px] font-light tracking-[-0.025em] leading-[1.08] sm:leading-[1.06] text-[#FAF9F6]"
              >
                <span className="block">{activeSlide.headline}</span>
                <span className="font-editorial italic font-normal text-[#CCE5AA] block mt-1">
                  {activeSlide.accentWord}
                </span>
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16, ease: ARCHITECTURAL_EASE }}
                className="text-[15px] sm:text-lg text-[#E6E0D6]/90 max-w-xl leading-relaxed font-light"
              >
                {activeSlide.subheadline}
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.28, ease: ARCHITECTURAL_EASE }}
                className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2 sm:pt-3"
              >
                <Link
                  href={activeSlide.ctaTo}
                  className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-gradient-to-b from-[#77B128] to-[#5F921C] hover:from-[#6DA323] hover:to-[#4F7B15] text-white text-sm font-medium tracking-[0.02em] transition-all duration-300 shadow-[0_12px_32px_-8px_rgba(109,163,35,0.6),inset_0_1px_0_rgba(255,255,255,0.3)] group"
                >
                  <span>{activeSlide.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <Link
                  href={activeSlide.secondaryTo}
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-full bg-white/12 hover:bg-white/22 backdrop-blur-xl border border-white/25 text-[#FAF9F6] text-sm font-medium transition-all duration-300"
                >
                  <span>{activeSlide.secondaryLabel}</span>
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Progress Indicators & Scroll Cue */}
        <div className="mt-10 sm:mt-14 pt-5 sm:pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-6">
          <div className="grid grid-cols-3 gap-3 sm:gap-6 flex-1 max-w-2xl">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  className="text-left group cursor-pointer focus:outline-none"
                >
                  <div className="h-[2px] w-full bg-white/20 overflow-hidden rounded-full mb-2.5">
                    {active && (
                      <motion.div
                        key={slide.id}
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{
                          duration: SLIDE_DURATION_MS / 1000,
                          ease: 'linear',
                        }}
                        className="h-full bg-[#8BC04A]"
                      />
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-mono text-[11px] ${
                        active ? 'text-[#8BC04A]' : 'text-white/50 group-hover:text-white/80'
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

          <a
            href="#overview"
            className="hidden md:inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-white/70 hover:text-[#CCE5AA] transition-colors"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
};
