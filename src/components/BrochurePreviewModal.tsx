'use client';

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Download, Printer, X } from 'lucide-react';
import { BrochureItem } from '@/data/brochures';
import { COMPANY_INFO } from '@/data/company';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';
import { lockSmoothScroll, unlockSmoothScroll } from './SmoothScrollProvider';

interface BrochurePreviewModalProps {
  brochure: BrochureItem | null;
  onClose: () => void;
}

export const BrochurePreviewModal: React.FC<BrochurePreviewModalProps> = ({
  brochure,
  onClose,
}) => {
  useEffect(() => {
    if (!brochure) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    lockSmoothScroll();
    window.addEventListener('keydown', onKeyDown);
    return () => {
      unlockSmoothScroll();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [brochure, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {brochure && (
        <div
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-2.5 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={brochure.title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#080808]/85 backdrop-blur-md"
          />

          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
            className="relative z-10 w-full max-w-2xl bg-[#151515] text-white border border-white/15 shadow-[0_36px_90px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] z-20"
              style={{
                background: 'linear-gradient(90deg, #FFD600, #FF6B00 65%, transparent)',
              }}
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close brochure preview"
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 w-11 h-11 min-w-[44px] min-h-[44px] bg-[#080808]/90 hover:bg-[#FFD600] text-white hover:text-[#080808] border border-white/15 hover:border-[#FFD600] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div data-lenis-prevent className="max-h-[90dvh] overflow-y-auto p-5 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3 pr-12 pb-5 sm:pb-6 border-b border-white/10">
                <img
                  src={COMPANY_INFO.logoPath}
                  alt="Findo360 by AI Desk — Company Logo"
                  className="h-8 sm:h-9 w-auto object-contain"
                />
                <span className="px-3 py-1 bg-[#080808] border border-white/12 font-mono text-[11px] sm:text-xs text-[#FFD600]">
                  {brochure.code}
                </span>
              </div>

              <div className="py-6 space-y-5">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF6B00]">
                    {brochure.category} · {brochure.edition}
                  </p>
                  <h2 className="text-xl sm:text-2xl font-normal text-white mt-1.5">
                    {brochure.title}
                  </h2>
                </div>

                <p className="text-sm text-[#A5A5A5] leading-relaxed font-light">
                  {brochure.summary}
                </p>

                <div className="p-4 sm:p-5 bg-white/[0.03] border border-white/10 space-y-3">
                  <h3 className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#FFD600]">
                    Document Contents
                  </h3>
                  <ul className="space-y-2.5">
                    {brochure.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-white/85 font-light"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#FFD600] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
                  <div className="p-2.5 sm:p-3 bg-[#080808] border border-white/10">
                    <p className="font-mono text-[10px] uppercase text-[#787878]">Length</p>
                    <p className="text-xs sm:text-sm font-medium text-white mt-0.5">{brochure.pages}</p>
                  </div>
                  <div className="p-2.5 sm:p-3 bg-[#080808] border border-white/10">
                    <p className="font-mono text-[10px] uppercase text-[#787878]">Format</p>
                    <p className="text-xs sm:text-sm font-medium text-white mt-0.5">{brochure.fileSize}</p>
                  </div>
                  <div className="p-2.5 sm:p-3 bg-[#080808] border border-white/10">
                    <p className="font-mono text-[10px] uppercase text-[#787878]">Edition</p>
                    <p className="text-xs sm:text-sm font-medium text-white mt-0.5">{brochure.edition}</p>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3">
                {brochure.pdfUrl ? (
                  <a
                    href={brochure.pdfUrl}
                    download
                    className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#FFD600] hover:bg-[#FF6B00] text-[#080808] hover:text-white text-xs sm:text-sm font-semibold transition-colors glow-yellow-btn"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Full PDF</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#FFD600] hover:bg-[#FF6B00] text-[#080808] hover:text-white text-xs sm:text-sm font-semibold transition-colors glow-yellow-btn cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print / Save Summary PDF</span>
                  </button>
                )}

                <p className="text-xs text-[#A5A5A5] text-center sm:text-right">
                  {COMPANY_INFO.contact.email}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
