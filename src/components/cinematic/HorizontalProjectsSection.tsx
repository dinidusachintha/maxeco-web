'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import {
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

gsap.registerPlugin(ScrollTrigger);

export const HorizontalProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<TileProject | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop (1024px+): Pinned Vertical-to-Horizontal Architectural Scroll Showcase
      mm.add('(min-width: 1024px)', () => {
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 112);

        const horizontalTween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.max(900, getScrollDistance() * 1.15)}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress})`;
              }
            },
          },
        });

        // Inner Image Counter-Parallax & Scale Inside Each Horizontal Panel
        const imgs = section.querySelectorAll<HTMLImageElement>('.h-project-img');
        imgs.forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.16, xPercent: -6 },
            {
              scale: 1.02,
              xPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: img.closest('.h-project-panel'),
                containerAnimation: horizontalTween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          );
        });
      });

      // Tablet & Mobile (<1024px): Natural swipe/vertical scroll with crisp reveal
      mm.add('(max-width: 1023px)', () => {
        const panels = section.querySelectorAll('.h-project-panel');
        gsap.from(panels, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects-horizontal"
      ref={sectionRef}
      aria-label="Selected Architectural Projects"
      className="relative z-30 bg-[#0D0D0D] text-white border-t border-white/10 overflow-hidden lg:h-[100svh] flex flex-col justify-between py-16 sm:py-20 lg:py-10"
    >
      {/* Top Editorial Header Row */}
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-10 lg:px-14 pt-2 lg:pt-12 flex flex-col sm:flex-row sm:items-end justify-between gap-5 shrink-0">
        <div className="space-y-2.5">
          <div className="inline-flex items-center gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#FFD600]">
            <span>/// 03</span>
            <span className="w-8 h-px bg-[#FF6B00]" />
            <span>SELECTED PROJECTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-normal tracking-[-0.03em] leading-[1.06] text-white">
            Architectural works in{' '}
            <span className="text-[#FFD600]">motion.</span>
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden lg:inline font-mono text-[11px] uppercase tracking-[0.2em] text-[#A5A5A5]">
            Scroll to pan gallery →
          </span>
          <Link
            href="/products"
            className="inline-flex items-center justify-between gap-5 px-4 py-2.5 bg-[#151515] hover:bg-[#1E1E1E] border border-white/12 text-white text-xs sm:text-sm font-medium transition-colors group"
          >
            <span>Explore Systems</span>
            <span className="w-6 h-6 border border-[#FF6B00]/80 group-hover:bg-[#FF6B00] text-[#FF6B00] group-hover:text-[#080808] flex items-center justify-center transition-colors">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
      </div>

      {/* Horizontal Track (Desktop Pinned Scroll / Mobile & Tablet Swipeable Snap Row) */}
      <div className="flex-1 flex items-center my-8 lg:my-6 overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory px-5 sm:px-10 lg:px-14">
        <div
          ref={trackRef}
          className="flex flex-row items-stretch gap-5 sm:gap-6 lg:gap-8 w-max will-change-transform"
        >
          {TILE_FITTED_PROJECTS.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setActiveProject(project)}
              aria-label={`Inspect project: ${project.title}`}
              className="h-project-panel snap-center group relative w-[86vw] sm:w-[74vw] md:w-[62vw] lg:w-[62vw] xl:w-[56vw] max-w-[820px] h-[380px] sm:h-[440px] lg:h-[60vh] max-h-[560px] shrink-0 overflow-hidden bg-[#151515] border border-white/12 hover:border-[#FFD600]/65 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFD600] transition-colors"
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-project-img w-full h-full object-cover object-center will-change-transform"
              />

              {/* Subtle bottom scrim only — keeps architectural photography pristine */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#080808]/92 via-[#080808]/40 to-transparent"
              />

              {/* Top-Left Minimal Project Index */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10 px-3 py-1 bg-[#080808]/75 backdrop-blur-md border border-white/12 font-mono text-[10px] tracking-[0.2em] text-[#FFD600]">
                0{idx + 1} / 0{TILE_FITTED_PROJECTS.length}
              </div>

              {/* Bottom Inset Translucent Dark Glass Bar */}
              <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 z-10 px-4 sm:px-6 py-4 bg-[#080808]/78 group-hover:bg-[#080808]/90 backdrop-blur-md border border-white/12 flex items-center justify-between gap-4 transition-colors">
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF6B00] truncate">
                    {project.category} · {project.location}
                  </span>
                  <h3 className="text-lg sm:text-2xl font-normal text-white tracking-[-0.02em] truncate mt-0.5">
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

      {/* Bottom Desktop Horizontal Scroll Progress Rail */}
      <div className="hidden lg:block max-w-[1440px] w-full mx-auto px-14 pb-2 shrink-0">
        <div className="w-full h-[2px] bg-white/10 overflow-hidden">
          <div
            ref={progressBarRef}
            style={{ transform: 'scaleX(0)', transformOrigin: 'left center' }}
            className="w-full h-full bg-gradient-to-r from-[#FFD600] to-[#FF6B00] will-change-transform"
          />
        </div>
      </div>

      {/* Project Specification Lightbox Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[80] bg-[#080808]/86 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="h-project-modal-title"
              className="relative w-full max-w-4xl bg-[#151515] border border-white/15 shadow-2xl overflow-hidden my-auto"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 w-9 h-9 bg-[#080808]/85 hover:bg-[#FFD600] text-white hover:text-[#080808] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-6 relative min-h-[250px] sm:min-h-[340px] bg-[#080808]">
                  <img
                    src={activeProject.image}
                    alt={activeProject.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <div>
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

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href="/products"
                      className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#FFD600] hover:bg-[#FF6B00] text-[#080808] hover:text-white text-xs font-semibold transition-colors"
                    >
                      <span>Explore Products</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-xs font-medium transition-colors"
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
    </section>
  );
};
