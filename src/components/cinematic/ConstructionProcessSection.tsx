'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ARCHITECTURAL_EASE } from '@/components/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface ProcessStage {
  number: string;
  phase: string;
  title: string;
  description: string;
  metrics: string;
  image: string;
  imageAlt: string;
}

const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    phase: 'STAGE 01 · GROUND ENGINEERING',
    title: 'Foundation',
    description:
      'Precision earthwork, geotechnical soil stabilization, deep reinforced concrete footings, and moisture-barrier groundwork establishing an unyielding architectural datum.',
    metrics: 'Reinforced Footings · Sub-Slab Waterproofing',
    image: '/images/hero-site-bg.jpg',
    imageAlt: 'Floodlit twilight architectural construction site foundation and groundwork',
  },
  {
    number: '02',
    phase: 'STAGE 02 · MONOLITHIC FRAME',
    title: 'Structural Construction',
    description:
      'Cantilevered concrete slabs, structural steel spans, and high-bond BlockWork masonry bonded with PlastMix 40 ready-mix plaster for rapid, razor-plumb building envelopes.',
    metrics: 'Monolithic Concrete · BlockWork & PlastMix 40',
    image: '/images/hero-cinematic-bg.jpg',
    imageAlt: 'Modern cantilevered concrete and glass residence structural frame at twilight',
  },
  {
    number: '03',
    phase: 'STAGE 03 · SURFACE CRAFT',
    title: 'Architectural Finishing',
    description:
      'Large-format porcelain and marble slabs laid with HighBond & TileFix adhesives, ultra-smooth Paint Guard skim coats, and crack-free Glory Tita-Cement monolithic surfaces.',
    metrics: 'HighBond 3ft×6ft · Paint Guard & Tita-Cement',
    image: '/images/tile-fitting-editorial.jpg',
    imageAlt: 'Master tiler laying large-format marble porcelain slab onto combed adhesive ridges',
  },
  {
    number: '04',
    phase: 'STAGE 04 · HANDOVER',
    title: 'Completed Modern House',
    description:
      'A sunlit, weather-resilient luxury residence uniting structural permanence, crisp stone-and-glass proportions, and enduring tropical architectural luxury.',
    metrics: 'Turnkey Architectural Delivery · Lifetime Durability',
    image: '/images/hero-architecture.jpg',
    imageAlt: 'Completed sunlit luxury modern travertine pool villa and courtyard',
  },
];

export const ConstructionProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveStage(idx),
          onEnterBack: () => setActiveStage(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = PROCESS_STAGES[activeStage] ?? PROCESS_STAGES[0];
  const progressPercent = ((activeStage + 1) / PROCESS_STAGES.length) * 100;

  return (
    <section
      id="construction-process"
      ref={sectionRef}
      aria-label="Construction Process Sticky Storytelling"
      className="relative z-30 bg-[#080808] text-white border-t border-white/10 py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-20">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#FFD600]">
              <span>/// 04</span>
              <span className="w-8 h-px bg-[#FF6B00]" />
              <span>CONSTRUCTION PROCESS</span>
            </div>
            <h2 className="text-[36px] sm:text-5xl lg:text-[56px] font-normal tracking-[-0.035em] leading-[1.05] text-white">
              From raw earth to{' '}
              <span className="bg-gradient-to-r from-[#FFD600] to-[#FF6B00] bg-clip-text text-transparent">
                finished architecture.
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-[#A5A5A5] max-w-md leading-relaxed font-light">
            Follow our four disciplined construction milestones—engineered for structural
            accuracy and effortless transition from groundwork to turnkey completion.
          </p>
        </div>

        {/* Sticky Split Storytelling Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT: Scroll-Driven Narrative Chapters */}
          <div className="lg:col-span-5 space-y-6 lg:space-y-0">
            {PROCESS_STAGES.map((stage, idx) => {
              const isActive = idx === activeStage;
              return (
                <div
                  key={stage.number}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveStage(idx)}
                  className={`relative lg:min-h-[52vh] flex flex-col justify-center py-8 lg:py-12 pl-6 sm:pl-8 border-l-2 transition-all duration-500 cursor-pointer ${
                    isActive
                      ? 'border-[#FFD600] opacity-100'
                      : 'border-white/12 opacity-60 lg:opacity-40 hover:opacity-80'
                  }`}
                >
                  {/* Active Glowing Milestone Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[7px] top-10 lg:top-1/2 lg:-translate-y-1/2 w-3 h-3 rounded-full transition-all duration-400 ${
                      isActive
                        ? 'bg-[#FFD600] shadow-[0_0_16px_#FFD600] scale-110'
                        : 'bg-[#2A2A2A]'
                    }`}
                  />

                  {/* Mobile-Only Stage Image */}
                  <div className="lg:hidden mb-5 overflow-hidden border border-white/12 bg-[#151515]">
                    <img
                      src={stage.image}
                      alt={stage.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full aspect-[16/10] object-cover"
                    />
                  </div>

                  <span
                    className={`font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] mb-2.5 transition-colors ${
                      isActive ? 'text-[#FFD600]' : 'text-[#A5A5A5]'
                    }`}
                  >
                    {stage.phase}
                  </span>

                  <h3 className="text-2xl sm:text-3xl lg:text-[38px] font-normal tracking-[-0.025em] text-white leading-tight">
                    {stage.title}
                  </h3>

                  <p className="mt-3.5 text-sm sm:text-[15px] text-[#A5A5A5] leading-relaxed font-light max-w-md">
                    {stage.description}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#FF6B00]">
                    <span className="w-4 h-px bg-[#FF6B00]" />
                    <span>{stage.metrics}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT (Desktop): Pinned Visual Stage with Crossfade + Clip-Path Mask + 3D Depth */}
          <div className="hidden lg:block lg:col-span-7 sticky top-24">
            <div className="relative h-[74vh] min-h-[520px] max-h-[720px] overflow-hidden bg-[#151515] border border-white/12 shadow-[0_40px_100px_-24px_rgba(0,0,0,0.95)] perspective-stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.number}
                  initial={{
                    opacity: 0,
                    scale: 1.09,
                    rotateY: -4,
                    clipPath: 'inset(8% 4% 8% 4%)',
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotateY: 0,
                    clipPath: 'inset(0% 0% 0% 0%)',
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.96,
                    clipPath: 'inset(0% 0% 10% 0%)',
                  }}
                  transition={{ duration: 0.62, ease: ARCHITECTURAL_EASE }}
                  className="absolute inset-0"
                >
                  <img
                    src={current.image}
                    alt={current.imageAlt}
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/92 via-[#080808]/15 to-[#080808]/35"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Top-Left Floating Stage Counter */}
              <div className="absolute top-6 left-6 right-6 z-20 flex items-center justify-between gap-4">
                <div className="px-3.5 py-1.5 bg-[#080808]/80 backdrop-blur-md border border-white/12 font-mono text-[11px] uppercase tracking-[0.22em] text-[#FFD600]">
                  STAGE {current.number} / 0{PROCESS_STAGES.length}
                </div>

                {/* Clickable Stage Switcher Dots */}
                <div className="flex items-center gap-2 bg-[#080808]/75 backdrop-blur-md border border-white/12 px-3 py-2">
                  {PROCESS_STAGES.map((s, idx) => (
                    <button
                      key={s.number}
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      aria-label={`Jump to stage ${s.number}: ${s.title}`}
                      className={`h-1.5 transition-all duration-300 cursor-pointer ${
                        idx === activeStage
                          ? 'w-7 bg-[#FFD600]'
                          : 'w-2.5 bg-white/25 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Bottom Stage Caption + Live Scroll Progress Bar */}
              <div className="absolute inset-x-6 bottom-6 z-20 p-5 bg-[#080808]/82 backdrop-blur-xl border border-white/12 space-y-3.5">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF6B00]">
                      {current.phase}
                    </span>
                    <h4 className="text-2xl font-normal text-white tracking-tight mt-0.5">
                      {current.title}
                    </h4>
                  </div>
                  <span className="font-monument text-3xl text-white/18">
                    {current.number}
                  </span>
                </div>

                {/* Animated Progress Rail */}
                <div className="w-full h-[2px] bg-white/12 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#FFD600] to-[#FF6B00] transition-all duration-500 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
