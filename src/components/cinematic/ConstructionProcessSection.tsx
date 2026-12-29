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

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: '(min-width: 1024px)',
        tablet: '(min-width: 768px) and (max-width: 1023px)',
        mobile: '(max-width: 767px)',
      },
      (context) => {
        const { mobile, tablet } = context.conditions ?? {};
        // On mobile/tablet the visual stage is sticky at the top, so trigger chapters
        // as they pass beneath the sticky stage (~58%–68% viewport height).
        const startPos = mobile ? 'top 66%' : tablet ? 'top 62%' : 'top 54%';
        const endPos = mobile ? 'bottom 52%' : tablet ? 'bottom 48%' : 'bottom 44%';

        stepRefs.current.forEach((el, idx) => {
          if (!el) return;
          ScrollTrigger.create({
            trigger: el,
            start: startPos,
            end: endPos,
            invalidateOnRefresh: true,
            onEnter: () => setActiveStage(idx),
            onEnterBack: () => setActiveStage(idx),
          });
        });
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  const current = PROCESS_STAGES[activeStage] ?? PROCESS_STAGES[0];
  const progressPercent = ((activeStage + 1) / PROCESS_STAGES.length) * 100;

  return (
    <section
      id="construction-process"
      ref={sectionRef}
      aria-label="Construction Process Sticky Storytelling"
      className="relative z-30 bg-[#080808] text-white border-t border-white/10 py-16 sm:py-24 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14 lg:mb-20">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5 sm:gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#FFD600]">
              <span>/// 04</span>
              <span className="w-6 sm:w-8 h-px bg-[#FF6B00]" />
              <span>CONSTRUCTION PROCESS</span>
            </div>
            <h2 className="text-fluid-section font-normal text-white">
              From raw earth to{' '}
              <span className="bg-gradient-to-r from-[#FFD600] to-[#FF6B00] bg-clip-text text-transparent">
                finished architecture.
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-[#A5A5A5] max-w-md leading-relaxed font-light">
            Follow our four disciplined construction milestones—synchronized smoothly as
            you scroll from raw foundation to completed modern residence.
          </p>
        </div>

        {/* Unified Sticky Storytelling Grid (Sticky Top Stage on Mobile/Tablet, Sticky Right Stage on Desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* PINNED VISUAL STAGE (Sticky at Top on Mobile/Tablet with top mask shroud, Sticky on Right on Desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-7 sticky top-[58px] sm:top-[66px] lg:top-24 z-20 bg-[#080808] pt-2.5 pb-3 -mx-4 px-4 sm:-mx-8 sm:px-8 lg:bg-transparent lg:p-0 lg:m-0">
            <div className="relative h-[34svh] sm:h-[42svh] lg:h-[74vh] min-h-[235px] sm:min-h-[320px] lg:min-h-[520px] max-h-[720px] overflow-hidden bg-[#151515] border border-white/12 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)] perspective-stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.number}
                  initial={{
                    opacity: 0,
                    scale: 1.08,
                    rotateY: -3,
                    clipPath: 'inset(7% 3% 7% 3%)',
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
                    clipPath: 'inset(0% 0% 9% 0%)',
                  }}
                  transition={{ duration: 0.56, ease: ARCHITECTURAL_EASE }}
                  className="absolute inset-0"
                >
                  <img
                    src={current.image}
                    alt={current.imageAlt}
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/94 via-[#080808]/18 to-[#080808]/35"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Top Floating Stage Counter & Interactive Switcher */}
              <div className="absolute top-3.5 left-3.5 right-3.5 sm:top-5 sm:left-5 sm:right-5 z-20 flex items-center justify-between gap-3">
                <div className="px-3 py-1 bg-[#080808]/82 backdrop-blur-md border border-white/12 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#FFD600]">
                  STAGE {current.number} / 0{PROCESS_STAGES.length}
                </div>

                <div className="flex items-center gap-1.5 bg-[#080808]/78 backdrop-blur-md border border-white/12 px-2.5 py-1.5">
                  {PROCESS_STAGES.map((s, idx) => (
                    <button
                      key={s.number}
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      aria-label={`Show stage ${s.number}: ${s.title}`}
                      className="min-h-[28px] flex items-center px-0.5 cursor-pointer"
                    >
                      <span
                        className={`block h-1.5 transition-all duration-300 ${
                          idx === activeStage
                            ? 'w-6 sm:w-7 bg-[#FFD600]'
                            : 'w-2 sm:w-2.5 bg-white/30 hover:bg-white/60'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Bottom Stage Caption + Live Scroll Progress Rail */}
              <div className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-5 sm:bottom-5 z-20 p-3.5 sm:p-5 bg-[#080808]/84 backdrop-blur-md border border-white/12 space-y-2.5 sm:space-y-3.5">
                <div className="flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <span className="block font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.18em] text-[#FF6B00] truncate">
                      {current.phase}
                    </span>
                    <h4 className="text-lg sm:text-2xl font-normal text-white tracking-tight mt-0.5 truncate">
                      {current.title}
                    </h4>
                  </div>
                  <span className="font-monument text-2xl sm:text-3xl text-white/18 shrink-0">
                    {current.number}
                  </span>
                </div>

                <div className="w-full h-[2px] bg-white/12 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#FFD600] to-[#FF6B00] transition-all duration-500 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SCROLL-DRIVEN NARRATIVE CHAPTERS (Below Sticky Stage on Mobile/Tablet, Left Column on Desktop) */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            {PROCESS_STAGES.map((stage, idx) => {
              const isActive = idx === activeStage;
              return (
                <div
                  key={stage.number}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveStage(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveStage(idx);
                    }
                  }}
                  className={`relative min-h-[34svh] sm:min-h-[38svh] lg:min-h-[52vh] flex flex-col justify-center py-7 sm:py-9 lg:py-12 pl-5 sm:pl-8 border-l-2 transition-all duration-400 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFD600] ${
                    isActive
                      ? 'border-[#FFD600] opacity-100'
                      : 'border-white/14 opacity-45 hover:opacity-80'
                  }`}
                >
                  {/* Active Glowing Milestone Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[7px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full transition-all duration-400 ${
                      isActive
                        ? 'bg-[#FFD600] shadow-[0_0_16px_#FFD600] scale-110'
                        : 'bg-[#2A2A2A]'
                    }`}
                  />

                  <span
                    className={`font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] mb-2 transition-colors ${
                      isActive ? 'text-[#FFD600]' : 'text-[#A5A5A5]'
                    }`}
                  >
                    {stage.phase}
                  </span>

                  <h3 className="text-2xl sm:text-3xl lg:text-[38px] font-normal tracking-[-0.025em] text-white leading-tight">
                    {stage.title}
                  </h3>

                  <p className="mt-3 text-[13.5px] sm:text-[15px] text-[#A5A5A5] leading-relaxed font-light max-w-md">
                    {stage.description}
                  </p>

                  <div className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#FF6B00]">
                    <span className="w-4 h-px bg-[#FF6B00] shrink-0" />
                    <span>{stage.metrics}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
