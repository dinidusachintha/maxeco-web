'use client';

import React, { useMemo, useState } from 'react';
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
import { BrochurePreviewModal } from '@/components/BrochurePreviewModal';
import {
  ARCHITECTURAL_EASE,
  PageTransition,
  Reveal,
} from '@/components/MotionPrimitives';
import {
  BROCHURE_CATEGORIES,
  BROCHURES,
  BrochureCategory,
  BrochureItem,
} from '@/data/brochures';

export const BrochuresClient: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BrochureCategory>('All');
  const [query, setQuery] = useState('');
  const [previewBrochure, setPreviewBrochure] = useState<BrochureItem | null>(null);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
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
  }, [selectedCategory, query]);

  return (
    <PageTransition>
      {/* Header Band */}
      <section className="pt-36 sm:pt-40 pb-16 bg-[#F3F0EA] bg-arch-grid border-b border-[#E6E0D6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#6DA323]">
              <span className="w-8 h-[1.5px] bg-[#6DA323]" />
              <span>Brochures &amp; Technical Library</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#1C1B19] leading-[1.08]">
              Product literature &amp;{' '}
              <span className="font-editorial italic text-[#6DA323]">
                technical data sheets
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[#56493C] leading-relaxed max-w-2xl">
              Access architectural catalogues, application guides, corporate profiles, and
              mineral specification documents curated for architects, engineers, and
              procurement teams.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter Strip */}
      <section className="sticky top-[82px] sm:top-[88px] z-30 bg-[#FAF9F6]/85 backdrop-blur-xl border-b border-[#E6E0D6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            {BROCHURE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'text-[#FAF9F6]'
                      : 'text-[#56493C] hover:text-[#1C1B19] bg-[#F3F0EA]/80'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="brochure-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#1C1B19] -z-10"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#8B7964] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search documents..."
              aria-label="Search brochures"
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#D1C7B8] text-sm text-[#1C1B19] placeholder:text-[#8B7964] focus:outline-none focus:border-[#6DA323]"
            />
          </div>
        </div>
      </section>

      {/* Document Grid */}
      <section className="py-16 sm:py-24 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((doc, idx) => (
              <motion.article
                key={doc.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.04,
                  ease: ARCHITECTURAL_EASE,
                }}
                className="group p-7 sm:p-8 rounded-3xl bg-white border border-[#E6E0D6] hover:border-[#6DA323]/60 hover:shadow-[0_20px_50px_-24px_rgba(28,27,25,0.14)] transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#F3F0EA] group-hover:bg-[#E5F2D2] text-[#8B7964] group-hover:text-[#426616] flex items-center justify-center transition-colors shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                      <span className="inline-block px-3 py-1 rounded-full bg-[#FAF9F6] border border-[#E6E0D6] font-mono text-[11px] text-[#56493C]">
                        {doc.code}
                      </span>
                      <p className="font-mono text-[11px] text-[#8B7964] mt-1">
                        {doc.pages} · {doc.fileSize}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6DA323]">
                      {doc.category} · {doc.edition}
                    </p>
                    <h2 className="text-xl font-medium text-[#1C1B19] mt-1 group-hover:text-[#426616] transition-colors">
                      {doc.title}
                    </h2>
                  </div>

                  <p className="text-sm text-[#56493C] leading-relaxed">
                    {doc.summary}
                  </p>

                  <ul className="space-y-1.5 pt-1">
                    {doc.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-xs text-[#6F5F4E] flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#6DA323] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-[#E6E0D6] flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPreviewBrochure(doc)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1C1B19] hover:bg-[#6DA323] text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Preview &amp; Print Sheet</span>
                  </button>

                  {doc.pdfUrl ? (
                    <a
                      href={doc.pdfUrl}
                      download
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D1C7B8] hover:border-[#6DA323] text-[#1C1B19] text-xs sm:text-sm font-medium transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download PDF</span>
                    </a>
                  ) : (
                    <Link
                      href={`/contact?product=${encodeURIComponent(doc.title)}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#D1C7B8] hover:border-[#6DA323] text-[#352E27] text-xs sm:text-sm font-medium transition-colors"
                    >
                      <span>Request Full PDF</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </motion.article>
            ))}
          </div>

          {/* Physical Architectural Sample Box Callout */}
          <Reveal className="mt-16">
            <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-[#1A2017] to-[#273420] text-[#FAF9F6] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#8BC04A]">
                  <Sparkles className="w-4 h-4" />
                  <span>Architect &amp; Specifier Program</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-light">
                  Request a Printed Catalogue &amp;{' '}
                  <span className="font-editorial italic text-[#CCE5AA]">
                    Physical Finish Swatch Kit
                  </span>
                </h3>
                <p className="text-sm text-[#D1C7B8] leading-relaxed">
                  Evaluating textures for a residential development, hotel, or commercial
                  project? Our team can arrange printed binders alongside tactile skim
                  coat, titanium cement, and mineral sample packs.
                </p>
              </div>
              <Link
                href="/contact?product=Architectural%20Swatch%20Kit%20%26%20Printed%20Brochures"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#6DA323] hover:bg-[#558418] text-white text-sm font-medium transition-colors shrink-0 self-start lg:self-center"
              >
                <BookOpen className="w-4 h-4" />
                <span>Order Specifier Pack</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <BrochurePreviewModal
        brochure={previewBrochure}
        onClose={() => setPreviewBrochure(null)}
      />
    </PageTransition>
  );
};
