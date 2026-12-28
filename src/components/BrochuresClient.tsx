'use client';

import React, { useCallback, useDeferredValue, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Download,
  Eye,
  FileText,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ARCHITECTURAL_EASE,
  ElasticPopReveal,
  LandingCurtainReveal,
  PageTransition,
} from '@/components/MotionPrimitives';
import {
  BROCHURE_CATEGORIES,
  BROCHURES,
  BrochureCategory,
  BrochureItem,
} from '@/data/brochures';

const BrochurePreviewModal = dynamic(
  () =>
    import('@/components/BrochurePreviewModal').then(
      (m) => m.BrochurePreviewModal
    ),
  { ssr: false }
);

export const BrochuresClient: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BrochureCategory>('All');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [previewBrochure, setPreviewBrochure] = useState<BrochureItem | null>(null);
  const handleCloseModal = useCallback(() => setPreviewBrochure(null), []);

  const filtered = useMemo(() => {
    const trimmed = deferredQuery.trim().toLowerCase();
    return BROCHURES.filter((item) => {
      const catOk =
        selectedCategory === 'All' || item.category === selectedCategory;
      const queryOk =
        !trimmed ||
        item.title.toLowerCase().includes(trimmed) ||
        item.summary.toLowerCase().includes(trimmed) ||
        item.code.toLowerCase().includes(trimmed);
      return catOk && queryOk;
    });
  }, [selectedCategory, deferredQuery]);

  return (
    <PageTransition>
      {/* Midnight Navy Technical Archive Header */}
      <section className="pt-28 sm:pt-36 lg:pt-40 pb-20 sm:pb-24 bg-[#07172B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <LandingCurtainReveal className="max-w-3xl space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono uppercase tracking-[0.18em] text-[#4ADE80]">
              <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
              <span>Brochures &amp; Technical Library</span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.06]">
              Product literature &amp;{' '}
              <span className="font-editorial italic text-[#4ADE80]">
                technical data sheets
              </span>
            </h1>
            <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
              Access architectural catalogues, application guides, corporate profiles, and
              mineral specification documents curated for architects, engineers, and
              procurement teams.
            </p>
          </LandingCurtainReveal>
        </div>
      </section>

      {/* Main Archive Body with Overlapping Glass Filter Dock */}
      <section className="pb-16 sm:pb-24 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          {/* Overlapping Floating Glass Filter Strip */}
          <div className="sticky top-[70px] sm:top-[84px] z-30 -mt-9 mb-10 rounded-2xl glass-subbar border border-[#E2E8F0] p-3 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 lg:pb-0 snap-x">
              {BROCHURE_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={`relative isolate shrink-0 snap-start px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'text-white'
                        : 'text-[#07172B] hover:bg-[#E2E8F0]/60 bg-[#F4F7FA]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="brochure-filter-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#07172B] z-0"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search documents..."
                aria-label="Search brochures"
                className="w-full pl-10 pr-9 py-2.5 rounded-full bg-[#F4F7FA] border border-[#CBD5E1] text-base sm:text-sm text-[#07172B] placeholder:text-[#64748B] focus:outline-none focus:border-[#07172B] focus:bg-white transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#07172B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Architectural Binder Spec Cards */}
          {filtered.length === 0 ? (
            <div className="py-16 px-6 text-center rounded-3xl bg-white border border-[#E2E8F0] space-y-4">
              <p className="text-lg font-medium text-[#07172B]">
                No matching brochures found
              </p>
              <p className="text-sm text-[#475569]">
                Try clearing your search or selecting another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All');
                }}
                className="px-5 py-2.5 rounded-full bg-[#07172B] hover:bg-[#16A34A] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {filtered.map((doc, idx) => (
                <motion.article
                  key={doc.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.42,
                    delay: Math.min(idx, 5) * 0.05,
                    ease: ARCHITECTURAL_EASE,
                  }}
                  className="group relative overflow-hidden p-5 sm:p-8 rounded-3xl bg-white border border-[#E2E8F0] hover:border-[#07172B] hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                {/* Left Binder Spine Accent */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1.5 bg-[#07172B] group-hover:bg-[#16A34A] transition-colors"
                />

                <div className="space-y-4 pl-2">
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#F4F7FA] group-hover:bg-[#07172B] text-[#07172B] group-hover:text-[#4ADE80] flex items-center justify-center transition-colors shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                      <span className="inline-block px-3 py-1 rounded-full bg-[#07172B] font-mono text-[11px] text-white">
                        {doc.code}
                      </span>
                      <p className="font-mono text-[11px] text-[#64748B] mt-1">
                        {doc.pages} · {doc.fileSize}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#16A34A]">
                      {doc.category} · {doc.edition}
                    </p>
                    <h2 className="text-xl font-medium text-[#07172B] mt-1 group-hover:text-[#16A34A] transition-colors">
                      {doc.title}
                    </h2>
                  </div>

                  <p className="text-sm text-[#475569] leading-relaxed">
                    {doc.summary}
                  </p>

                  <ul className="space-y-1.5 pt-1">
                    {doc.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-xs text-[#07172B] flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 sm:pt-6 mt-5 sm:mt-6 pl-2 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setPreviewBrochure(doc)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#07172B] hover:bg-[#16A34A] text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Preview &amp; Print Sheet</span>
                  </button>

                  {doc.pdfUrl ? (
                    <a
                      href={doc.pdfUrl}
                      download
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#F4F7FA] border border-[#CBD5E1] hover:border-[#07172B] text-[#07172B] text-xs sm:text-sm font-medium transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download PDF</span>
                    </a>
                  ) : (
                    <Link
                      href={`/contact?product=${encodeURIComponent(doc.title)}`}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F4F7FA] border border-[#CBD5E1] hover:border-[#07172B] text-[#07172B] text-xs sm:text-sm font-medium transition-colors"
                    >
                      <span>Request Full PDF</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </motion.article>
              ))}
            </div>
          )}

          {/* Physical Architectural Sample Box Callout */}
          <ElasticPopReveal className="mt-12 sm:mt-16">
            <div className="rounded-3xl p-7 sm:p-12 bg-[#07172B] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#4ADE80]">
                  <Sparkles className="w-4 h-4" />
                  <span>Architect &amp; Specifier Program</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-light">
                  Request a Printed Catalogue &amp;{' '}
                  <span className="font-editorial italic text-[#4ADE80]">
                    Physical Finish Swatch Kit
                  </span>
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  Evaluating textures for a residential development, hotel, or commercial
                  project? Our team can arrange printed binders alongside tactile skim
                  coat, titanium cement, and mineral sample packs.
                </p>
              </div>
              <Link
                href="/contact?product=Architectural%20Swatch%20Kit%20%26%20Printed%20Brochures"
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#16A34A] hover:bg-white hover:text-[#07172B] text-white text-sm font-medium transition-colors shrink-0"
              >
                <BookOpen className="w-4 h-4" />
                <span>Order Specifier Pack</span>
              </Link>
            </div>
          </ElasticPopReveal>
        </div>
      </section>

      <BrochurePreviewModal brochure={previewBrochure} onClose={handleCloseModal} />
    </PageTransition>
  );
};
