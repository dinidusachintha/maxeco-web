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
      {/* Header Band — Refined Pale Sage */}
      <section className="pt-28 sm:pt-36 lg:pt-40 pb-12 sm:pb-16 bg-[#E9F3EC] border-b border-[#D3E5D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <LandingCurtainReveal className="max-w-3xl space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#D8E6DC] text-xs font-mono uppercase tracking-[0.18em] text-[#0E3B25]">
              <span className="w-2 h-2 rounded-full bg-[#3FA34D]" />
              <span>Brochures &amp; Technical Library</span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#0E3B25] leading-[1.08]">
              Product literature &amp;{' '}
              <span className="font-editorial italic text-[#3FA34D]">
                technical data sheets
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[#4A6155] leading-relaxed max-w-2xl">
              Access architectural catalogues, application guides, corporate profiles, and
              mineral specification documents curated for architects, engineers, and
              procurement teams.
            </p>
          </LandingCurtainReveal>
        </div>
      </section>

      {/* Sticky Glass Filter Strip */}
      <section className="sticky top-[68px] sm:top-[84px] z-30 glass-subbar border-b border-[#D8E6DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 sm:py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-0.5 lg:pb-0 snap-x">
            {BROCHURE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative shrink-0 snap-start px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'text-[#0E3B25] hover:bg-[#EAF5EC] bg-[#F6F9F6]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="brochure-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#0E3B25] -z-10"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#3FA34D] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search documents..."
              aria-label="Search brochures"
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#D8E6DC] text-base sm:text-sm text-[#0E3B25] placeholder:text-[#4A6155] focus:outline-none focus:border-[#3FA34D]"
            />
          </div>
        </div>
      </section>

      {/* Document Grid — Crisp Botanical Off-White with Elevated White Cards */}
      <section className="py-12 sm:py-20 bg-[#F4F8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {filtered.map((doc, idx) => (
              <motion.article
                key={doc.id}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.58,
                  delay: (idx % 2) * 0.08,
                  ease: ARCHITECTURAL_EASE,
                }}
                className="group p-5 sm:p-8 rounded-3xl bg-white border border-[#D8E6DC] hover:border-[#3FA34D] hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#EAF5EC] group-hover:bg-[#0E3B25] text-[#0E3B25] group-hover:text-[#6BD078] flex items-center justify-center transition-colors shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                      <span className="inline-block px-3 py-1 rounded-full bg-[#F6F9F6] border border-[#D8E6DC] font-mono text-[11px] text-[#0E3B25]">
                        {doc.code}
                      </span>
                      <p className="font-mono text-[11px] text-[#4A6155] mt-1">
                        {doc.pages} · {doc.fileSize}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3FA34D]">
                      {doc.category} · {doc.edition}
                    </p>
                    <h2 className="text-xl font-medium text-[#0E3B25] mt-1 group-hover:text-[#3FA34D] transition-colors">
                      {doc.title}
                    </h2>
                  </div>

                  <p className="text-sm text-[#4A6155] leading-relaxed">
                    {doc.summary}
                  </p>

                  <ul className="space-y-1.5 pt-1">
                    {doc.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-xs text-[#0E3B25] flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#3FA34D] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 sm:pt-6 mt-5 sm:mt-6 border-t border-[#D8E6DC] flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setPreviewBrochure(doc)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#0E3B25] hover:bg-[#3FA34D] text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Preview &amp; Print Sheet</span>
                  </button>

                  {doc.pdfUrl ? (
                    <a
                      href={doc.pdfUrl}
                      download
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#D8E6DC] hover:border-[#3FA34D] text-[#0E3B25] text-xs sm:text-sm font-medium transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download PDF</span>
                    </a>
                  ) : (
                    <Link
                      href={`/contact?product=${encodeURIComponent(doc.title)}`}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-[#D8E6DC] hover:border-[#3FA34D] text-[#0E3B25] text-xs sm:text-sm font-medium transition-colors"
                    >
                      <span>Request Full PDF</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </motion.article>
            ))}
          </div>

          {/* Physical Architectural Sample Box Callout — Deep Executive Forest Green */}
          <ElasticPopReveal className="mt-12 sm:mt-16">
            <div className="rounded-3xl p-6 sm:p-12 bg-[#0A2E1D] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#6BD078]">
                  <Sparkles className="w-4 h-4" />
                  <span>Architect &amp; Specifier Program</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-light">
                  Request a Printed Catalogue &amp;{' '}
                  <span className="font-editorial italic text-[#6BD078]">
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
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#3FA34D] hover:bg-white hover:text-[#0E3B25] text-white text-sm font-medium transition-colors shrink-0"
              >
                <BookOpen className="w-4 h-4" />
                <span>Order Specifier Pack</span>
              </Link>
            </div>
          </ElasticPopReveal>
        </div>
      </section>

      <BrochurePreviewModal
        brochure={previewBrochure}
        onClose={handleCloseModal}
      />
    </PageTransition>
  );
};
