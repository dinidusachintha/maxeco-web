'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Layers, MapPin, Maximize2, X } from 'lucide-react';
import { TILE_FITTED_PROJECTS, TileProject } from '@/data/projects';
import {
  ARCHITECTURAL_EASE,
  ApertureImageReveal,
  BlurScaleReveal,
} from '@/components/MotionPrimitives';
import { OptimizedImage } from '@/components/OptimizedImage';

export const TileFittedProjectsSection: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const [activeProject, setActiveProject] = useState<TileProject | null>(null);

  const visibleProjects = showAll
    ? TILE_FITTED_PROJECTS
    : TILE_FITTED_PROJECTS.slice(0, 2);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject]);

  return (
    <section
      id="tile-projects"
      aria-label="Selected Tile-Fitted Projects"
      className="bg-[#0B0F14] text-white border-t border-white/10 py-16 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
        {/* Top Reference Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <BlurScaleReveal>
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#22C55E]">
                <span>///</span>
                <span>TILE-FITTED INSTALLATIONS</span>
              </div>
              <h2 className="text-[36px] sm:text-5xl lg:text-[56px] font-normal tracking-[-0.03em] leading-[1.06] text-white">
                Selected projects
              </h2>
            </div>
          </BlurScaleReveal>

          <BlurScaleReveal delay={0.1}>
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center justify-between gap-7 px-5 py-3 bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-white text-sm font-medium transition-all duration-250 group cursor-pointer self-start sm:self-auto"
            >
              <span>{showAll ? 'Show featured' : 'All projects'}</span>
              <span className="w-7 h-7 border border-[#22C55E]/80 group-hover:bg-[#22C55E] text-[#22C55E] group-hover:text-[#040E1A] flex items-center justify-center transition-colors">
                <ArrowRight
                  className={`w-3.5 h-3.5 transition-transform duration-250 ${
                    showAll
                      ? '-rotate-90'
                      : 'group-hover:translate-x-0.5'
                  }`}
                />
              </span>
            </button>
          </BlurScaleReveal>
        </div>

        {/* Asymmetric Reference Editorial Project Grid (7/5 + expandable 5/7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          {visibleProjects.map((project, idx) => {
            const colSpanClass =
              project.layoutSpan === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5';

            return (
              <ApertureImageReveal
                key={project.id}
                delay={(idx % 2) * 0.1}
                className={colSpanClass}
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Inspect tile-fitted project: ${project.title}`}
                  className="relative w-full h-[340px] sm:h-[440px] lg:h-[520px] overflow-hidden bg-[#111820] group text-left block cursor-pointer focus-visible:outline-2 focus-visible:outline-[#22C55E]"
                >
                  <OptimizedImage
                    src={project.image}
                    alt={project.imageAlt}
                    darkSkeleton
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />

                  {/* Subtle bottom readability scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                  />

                  {/* Reference Bottom Inset Translucent Dark Glass Bar */}
                  <div className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-5 sm:bottom-5 z-10 px-4 sm:px-5 py-3.5 sm:py-4 bg-[#0B0F14]/74 group-hover:bg-[#0B0F14]/88 backdrop-blur-md border border-white/12 flex items-center justify-between gap-4 transition-colors duration-300">
                    <div className="min-w-0">
                      <h3 className="text-[15px] sm:text-base font-normal text-white tracking-[-0.01em] truncate">
                        {project.title}
                      </h3>
                      <p className="text-[11px] font-mono text-white/55 truncate mt-0.5">
                        {project.category} · {project.location}
                      </p>
                    </div>

                    <span className="w-8 h-8 shrink-0 border border-[#22C55E]/75 group-hover:bg-[#22C55E] text-[#22C55E] group-hover:text-[#040E1A] flex items-center justify-center transition-colors duration-250">
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-250 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              </ApertureImageReveal>
            );
          })}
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
            className="fixed inset-0 z-50 bg-[#040A12]/82 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="relative w-full max-w-4xl bg-[#0D141D] border border-white/15 shadow-2xl overflow-hidden my-auto"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 w-9 h-9 bg-[#0B0F14]/80 hover:bg-[#22C55E] text-white hover:text-[#040E1A] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-6 relative min-h-[260px] sm:min-h-[340px] bg-[#090E14]">
                  <OptimizedImage
                    src={activeProject.image}
                    alt={activeProject.imageAlt}
                    darkSkeleton
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#22C55E]">
                        /// {activeProject.category}
                      </span>
                      <h3
                        id="project-modal-title"
                        className="mt-2 text-2xl sm:text-3xl font-normal tracking-tight text-white"
                      >
                        {activeProject.title}
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 gap-3 py-3.5 border-y border-white/10 text-xs">
                      <div className="flex items-center gap-2 text-white/75">
                        <MapPin className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
                        <span>{activeProject.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-white/75">
                        <Maximize2 className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
                        <span>{activeProject.area}</span>
                      </div>
                      <div className="col-span-2 flex items-start gap-2 text-white/75">
                        <Layers className="w-3.5 h-3.5 text-[#22C55E] shrink-0 mt-0.5" />
                        <span>{activeProject.tileSpec}</span>
                      </div>
                    </div>

                    <p className="text-sm text-white/70 leading-relaxed font-light">
                      {activeProject.summary}
                    </p>

                    <div className="space-y-2.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                        Maxeco Systems Specified
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.maxecoSystems.map((system) => (
                          <span
                            key={system}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/[0.06] border border-white/12 text-xs text-white/90"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E]" />
                            {system}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href="/products"
                      className="inline-flex items-center gap-3 px-4 py-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-medium transition-colors"
                    >
                      <span>Explore Tile Systems</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-xs font-medium transition-colors"
                    >
                      <span>Request Project Spec</span>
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
