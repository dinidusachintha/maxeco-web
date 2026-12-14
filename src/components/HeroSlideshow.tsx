'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES } from '@/data/company';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

const SLIDE_DURATION_MS = 6500;

export const HeroSlideshow: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeSlide = HERO_SLIDES[currentIndex];

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, currentIndex]);

  const goTo = (index: number) => {
    setCurrentIndex((index + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <section
      className="relative min-h-[94vh] lg:min-h-[98vh] pt-28 sm:pt-32 flex items-center overflow-hidden bg-[#181A16]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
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
            className="w-full h-full object-cover"
          />
          {/* Rich architectural readability gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#141612]/88 via-[#181A16]/55 to-[#181A16]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141612]/82 via-transparent to-[#141612]/35" />
        </motion.div>
      </AnimatePresence>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          {/* Left Editorial Typography */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.72, ease: ARCHITECTURAL_EASE }}
                className="space-y-6"
              >
                {/* Eyebrow Badge */}
                <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/12 backdrop-blur-xl border border-white/20 text-[#E5F2D2] text-xs font-mono uppercase tracking-[0.18em]">
                  <span className="w-2 h-2 rounded-full bg-[#8BC04A] animate-pulse" />
                  <span>{activeSlide.eyebrow}</span>
                </div>

                {/* Display Headline */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-light tracking-[-0.025em] leading-[1.06] text-[#FAF9F6]">
                  <span className="block">{activeSlide.headline}</span>
                  <span className="font-editorial italic font-normal text-[#CCE5AA] block mt-1">
                    {activeSlide.accentWord}
                  </span>
                </h1>

                {/* Description */}
                <p className="text-base sm:text-lg text-[#E6E0D6]/90 max-w-xl leading-relaxed font-light">
                  {activeSlide.subheadline}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-4 pt-3">
                  <Link
                    href={activeSlide.ctaTo}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-b from-[#77B128] to-[#5F921C] hover:from-[#6DA323] hover:to-[#4F7B15] text-white text-sm font-medium tracking-[0.02em] transition-all duration-300 shadow-[0_12px_32px_-8px_rgba(109,163,35,0.6),inset_0_1px_0_rgba(255,255,255,0.3)] group"
                  >
                    <span>{activeSlide.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>

                  <Link
                    href={activeSlide.secondaryTo}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/12 hover:bg-white/22 backdrop-blur-xl border border-white/25 text-[#FAF9F6] text-sm font-medium transition-all duration-300"
                  >
                    <span>{activeSlide.secondaryLabel}</span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Architectural Metric & Slideshow Controls */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-5">
            {/* Floating Glass Spec Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`metric-${activeSlide.id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.55, ease: ARCHITECTURAL_EASE }}
                className="w-full sm:w-72 p-5 rounded-2xl bg-[#181A16]/55 backdrop-blur-2xl border border-white/18 shadow-[0_20px_48px_-16px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.18)] text-[#FAF9F6]"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B2A38E]">
                    Highlight 0{currentIndex + 1}
                  </span>
                  <span className="text-3xl font-light text-[#8BC04A]">
                    {activeSlide.metricValue}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#E6E0D6] font-light">
                  {activeSlide.metricLabel}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Slideshow Control Bar */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => goTo(currentIndex - 1)}
                aria-label="Previous slide"
                className="w-11 h-11 rounded-full bg-white/12 hover:bg-white/25 backdrop-blur-xl border border-white/22 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => goTo(currentIndex + 1)}
                aria-label="Next slide"
                className="w-11 h-11 rounded-full bg-white/12 hover:bg-white/25 backdrop-blur-xl border border-white/22 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                className="w-11 h-11 rounded-full bg-white/12 hover:bg-white/25 backdrop-blur-xl border border-white/22 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Progress Indicators & Scroll Cue */}
        <div className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="grid grid-cols-3 gap-4 sm:gap-6 flex-1 max-w-2xl">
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
                        key={`${slide.id}-${isPaused ? 'paused' : 'playing'}`}
                        initial={{ width: '0%' }}
                        animate={{ width: isPaused ? '45%' : '100%' }}
                        transition={{
                          duration: isPaused ? 0.3 : SLIDE_DURATION_MS / 1000,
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
