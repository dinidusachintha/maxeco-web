'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  MapPin,
  Maximize2,
  X,
} from 'lucide-react';
import { TILE_FITTED_PROJECTS, TileProject } from '@/data/projects';
import { ARCHITECTURAL_EASE } from '@/components/MotionPrimitives';
import {
  lockSmoothScroll,
  smoothScrollTo,
  unlockSmoothScroll,
} from '@/components/SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger);

export const HorizontalProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackViewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeProject, setActiveProject] = useState<TileProject | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setIsReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    lockSmoothScroll();
    window.addEventListener('keydown', onKeyDown);
    return () => {
      unlockSmoothScroll();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  // Smoothly scroll to any specific project panel across desktop, tablet, mobile & reduced motion
  const jumpToProject = useCallback((idx: number) => {
    const total = TILE_FITTED_PROJECTS.length;
    const clamped = Math.max(0, Math.min(total - 1, idx));
    if (total <= 1) return;

    const st = triggerRef.current;
    if (st && !isReducedMotion) {
      const targetScroll = st.start + (clamped / (total - 1)) * (st.end - st.start);
      smoothScrollTo(targetScroll);
      return;
    }

    // Fallback for prefers-reduced-motion native horizontal scroll container
    const viewport = trackViewportRef.current;
    if (viewport) {
      const panels = viewport.querySelectorAll<HTMLElement>('.h-project-panel');
      const targetPanel = panels[clamped];
      if (targetPanel) {
        targetPanel.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
        setActiveIdx(clamped);
      }
    }
  }, [isReducedMotion]);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const viewport = trackViewportRef.current;
    if (!section || !track || !viewport) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: '(min-width: 1024px)',
        tablet: '(min-width: 768px) and (max-width: 1023px)',
        mobile: '(max-width: 767px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { mobile, tablet, reduceMotion } = context.conditions ?? {};
        if (reduceMotion) return;

        const pinMultiplier = mobile ? 0.92 : tablet ? 1.02 : 1.12;
        const minPinSpan = mobile ? 580 : tablet ? 760 : 900;

        // Exact DOM-measured scroll distance across all breakpoints (including 640px–767px)
        const getScrollDistance = () => {
          const styles = window.getComputedStyle(viewport);
          const padX =
            (parseFloat(styles.paddingLeft) || 0) +
            (parseFloat(styles.paddingRight) || 0);
          const innerVisibleWidth = Math.max(1, viewport.clientWidth - padX);
          return Math.max(0, track.scrollWidth - innerVisibleWidth);
        };

        // Unified Pinned Vertical-to-Horizontal Scroll across Desktop, Tablet, and Mobile
        const horizontalTween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.max(minPinSpan, getScrollDistance() * pinMultiplier)}`,
            pin: true,
            scrub: mobile ? 0.65 : 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              triggerRef.current = self;
            },
            onUpdate: (self) => {
              triggerRef.current = self;
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress})`;
              }
              const nextIdx = Math.min(
                TILE_FITTED_PROJECTS.length - 1,
                Math.round(self.progress * (TILE_FITTED_PROJECTS.length - 1))
              );
              setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));
            },
          },
        });

        triggerRef.current = horizontalTween.scrollTrigger ?? null;

        // Unified Inner Image Counter-Parallax & Scale Inside Each Horizontal Panel
        const imgScaleStart = mobile ? 1.1 : tablet ? 1.13 : 1.16;
        const imgDrift = mobile ? 3.5 : tablet ? 5 : 6;
        const imgs = section.querySelectorAll<HTMLImageElement>('.h-project-img');
        imgs.forEach((img) => {
          gsap.fromTo(
            img,
            { scale: imgScaleStart, xPercent: -imgDrift },
            {
              scale: 1.01,
              xPercent: imgDrift,
              ease: 'none',
              scrollTrigger: {
                trigger: img.closest('.h-project-panel'),
                containerAnimation: horizontalTween,
                start: 'left right',
                end: 'right left',
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        return () => {
          triggerRef.current = null;
        };
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <>
      <section
        id="projects-horizontal"
        ref={sectionRef}
        aria-label="Selected Architectural Projects"
        className="relative z-30 bg-[#0D0D0D] text-white border-t border-white/10 overflow-hidden h-[100svh] w-full max-w-full flex flex-col justify-between pt-20 sm:pt-24 lg:pt-16 pb-6 sm:pb-8 lg:pb-10"
      >
        {/* Top Editorial Header Row */}
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-14 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-5 shrink-0">
          <div className="space-y-1.5 sm:space-y-2.5">
            <div className="inline-flex items-center gap-2.5 sm:gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#FFD600]">
              <span>/// 03</span>
              <span className="w-6 sm:w-8 h-px bg-[#FF6B00]" />
              <span>SELECTED PROJECTS</span>
            </div>
            <h2 className="text-fluid-section font-normal text-white">
              Architectural works in{' '}
              <span className="text-[#FFD600]">motion.</span>
            </h2>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#A5A5A5]">
              {isReducedMotion ? 'Swipe to explore →' : 'Scroll to shift →'}
            </span>
            <Link
              href="/products"
              className="min-h-[40px] sm:min-h-[44px] inline-flex items-center justify-between gap-3.5 px-3.5 sm:px-4 py-2 bg-[#151515] hover:bg-[#1E1E1E] active:scale-[0.98] border border-white/12 text-white text-xs sm:text-sm font-medium transition-colors group"
            >
              <span>Systems</span>
              <span className="w-6 h-6 border border-[#FF6B00]/80 group-hover:bg-[#FF6B00] text-[#FF6B00] group-hover:text-[#080808] flex items-center justify-center transition-colors">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>

        {/* Unified Horizontal Pinned Scroll Track (Native scroll fallback for reduced-motion) */}
        <div
          ref={trackViewportRef}
          className={`w-full max-w-full min-w-0 flex-1 flex items-center px-4 sm:px-8 lg:px-14 my-3 sm:my-5 ${
            isReducedMotion ? 'overflow-x-auto no-scrollbar' : 'overflow-hidden'
          }`}
        >
          <div
            ref={trackRef}
            className="flex flex-row items-stretch gap-4 sm:gap-6 lg:gap-8 w-max will-change-transform"
          >
            {TILE_FITTED_PROJECTS.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveProject(project)}
                aria-label={`Inspect project: ${project.title}`}
                className="h-project-panel group relative w-[84vw] sm:w-[74vw] md:w-[66vw] lg:w-[58vw] xl:w-[54vw] max-w-[820px] h-[48svh] sm:h-[54svh] lg:h-[58svh] min-h-[280px] max-h-[560px] shrink-0 overflow-hidden bg-[#151515] border border-white/12 hover:border-[#FFD600]/65 active:scale-[0.99] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFD600] transition-all"
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-project-img w-full h-full object-cover object-center will-change-transform"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080808]/94 via-[#080808]/45 to-transparent"
                />

                {/* Top-Left Index Stamp */}
                <div className="absolute top-3.5 left-3.5 sm:top-5 sm:left-5 z-10 px-3 py-1 bg-[#080808]/80 backdrop-blur-md border border-white/12 font-mono text-[10px] tracking-[0.2em] text-[#FFD600]">
                  0{idx + 1} / 0{TILE_FITTED_PROJECTS.length}
                </div>

                {/* Bottom Inset Dark Glass Bar */}
                <div className="absolute inset-x-3 bottom-3 sm:inset-x-5 sm:bottom-5 z-10 px-3.5 sm:px-6 py-3 sm:py-4 bg-[#080808]/82 group-hover:bg-[#080808]/92 backdrop-blur-md border border-white/12 flex items-center justify-between gap-3 transition-colors">
                  <div className="min-w-0">
                    <span className="block font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] text-[#FF6B00] truncate">
                      {project.category} · {project.location}
                    </span>
                    <h3 className="text-base sm:text-2xl font-normal text-white tracking-[-0.02em] truncate mt-0.5">
                      {project.title}
                    </h3>
                  </div>

                  <span className="w-9 h-9 shrink-0 border border-[#FFD600]/80 group-hover:bg-[#FFD600] text-[#FFD600] group-hover:text-[#080808] flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Unified Bottom Progress Bar, Project Indicators & Jump Controls (All Screens) */}
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-14 space-y-3 shrink-0">
          <div className="w-full h-[2px] bg-white/12 overflow-hidden">
            <div
              ref={progressBarRef}
              style={{
                transform: isReducedMotion
                  ? `scaleX(${(activeIdx + 1) / TILE_FITTED_PROJECTS.length})`
                  : 'scaleX(0)',
                transformOrigin: 'left center',
              }}
              className="w-full h-full bg-gradient-to-r from-[#FFD600] to-[#FF6B00] will-change-transform"
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Project indicators"
            >
              {TILE_FITTED_PROJECTS.map((project, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={`proj-ind-${project.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Jump to project ${idx + 1}: ${project.title}`}
                    onClick={() => jumpToProject(idx)}
                    className="min-h-[44px] flex items-center px-0.5 cursor-pointer"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        active ? 'w-8 bg-[#FFD600]' : 'w-2.5 bg-white/25 hover:bg-white/55'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#A5A5A5] mr-1">
                <span className="text-white">0{activeIdx + 1}</span> / 0
                {TILE_FITTED_PROJECTS.length}
              </span>
              <button
                type="button"
                onClick={() => jumpToProject(activeIdx - 1)}
                disabled={activeIdx === 0}
                aria-label="Previous project"
                className="w-11 h-11 min-w-[44px] min-h-[44px] bg-[#151515] hover:border-[#FFD600] border border-white/15 text-white disabled:opacity-35 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => jumpToProject(activeIdx + 1)}
                disabled={activeIdx === TILE_FITTED_PROJECTS.length - 1}
                aria-label="Next project"
                className="w-11 h-11 min-w-[44px] min-h-[44px] bg-[#151515] hover:border-[#FFD600] border border-white/15 text-white disabled:opacity-35 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Project Specification Lightbox Modal — Rendered OUTSIDE the GSAP-pinned section so it is never trapped or clipped */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[80] bg-[#080808]/88 backdrop-blur-md flex items-end sm:items-center justify-center p-2.5 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="h-project-modal-title"
              className="relative w-full max-w-4xl bg-[#151515] border border-white/15 shadow-2xl overflow-hidden"
            >
              {/* Persistent Close Button Anchored Outside the Scrollable Inner Body */}
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-3.5 right-3.5 z-30 w-11 h-11 min-w-[44px] min-h-[44px] bg-[#080808]/90 hover:bg-[#FFD600] text-white hover:text-[#080808] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div
                data-lenis-prevent
                className="max-h-[90dvh] overflow-y-auto grid grid-cols-1 md:grid-cols-12"
              >
                <div className="md:col-span-6 relative aspect-[16/10] md:aspect-auto md:min-h-[360px] bg-[#080808]">
                  <img
                    src={activeProject.image}
                    alt={activeProject.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="md:col-span-6 p-5 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <div className="pr-12">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFD600]">
                        /// {activeProject.category}
                      </span>
                      <h3
                        id="h-project-modal-title"
                        className="mt-2 text-2xl sm:text-3xl font-normal tracking-tight text-white"
                      >
                        {activeProject.title}
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 gap-3 py-3.5 border-y border-white/10 text-xs">
                      <div className="flex items-center gap-2 text-white/80">
                        <MapPin className="w-3.5 h-3.5 text-[#FF6B00] shrink-0" />
                        <span>{activeProject.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-white/80">
                        <Maximize2 className="w-3.5 h-3.5 text-[#FF6B00] shrink-0" />
                        <span>{activeProject.area}</span>
                      </div>
                      <div className="col-span-2 flex items-start gap-2 text-white/80">
                        <Layers className="w-3.5 h-3.5 text-[#FFD600] shrink-0 mt-0.5" />
                        <span>{activeProject.tileSpec}</span>
                      </div>
                    </div>

                    <p className="text-sm text-[#A5A5A5] leading-relaxed font-light">
                      {activeProject.summary}
                    </p>

                    <div className="space-y-2.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                        Specified Building Systems
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.maxecoSystems.map((system) => (
                          <span
                            key={system}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/[0.05] border border-white/12 text-xs text-white/90"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#FFD600]" />
                            {system}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
                    <Link
                      href="/products"
                      onClick={() => setActiveProject(null)}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2.5 px-5 py-2.5 bg-[#FFD600] hover:bg-[#FF6B00] text-[#080808] hover:text-white text-xs font-semibold transition-colors"
                    >
                      <span>Explore Products</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/contact"
                      onClick={() => setActiveProject(null)}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-xs font-medium transition-colors"
                    >
                      <span>Request Spec</span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
