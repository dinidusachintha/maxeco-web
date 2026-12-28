'use client';

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Download, Printer, X } from 'lucide-react';
import { BrochureItem } from '@/data/brochures';
import { COMPANY_INFO } from '@/data/company';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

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
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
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
            className="absolute inset-0 bg-[#0E3B25]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
            className="relative z-10 w-full max-w-2xl max-h-[92dvh] sm:max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#D8E6DC] shadow-2xl p-5 sm:p-10"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close brochure preview"
              className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-full bg-[#EAF5EC] hover:bg-[#0E3B25] hover:text-white text-[#0E3B25] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Branded Spec Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pr-10 pb-5 sm:pb-6 border-b border-[#D8E6DC]">
              <img
                src={COMPANY_INFO.logoPath}
                alt="Company Logo"
                className="h-8 sm:h-9 w-auto object-contain"
              />
              <span className="px-3 py-1 rounded-full bg-[#EAF5EC] font-mono text-[11px] sm:text-xs text-[#0E3B25]">
                {brochure.code}
              </span>
            </div>

            <div className="py-6 space-y-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#3FA34D]">
                  {brochure.category} · {brochure.edition}
                </p>
                <h2 className="text-2xl font-medium text-[#0E3B25] mt-1">
                  {brochure.title}
                </h2>
              </div>

              <p className="text-sm text-[#4A6155] leading-relaxed">
                {brochure.summary}
              </p>

              <div className="p-5 rounded-2xl bg-[#F6F9F6] border border-[#D8E6DC] space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#4A6155]">
                  Document Contents
                </h3>
                <ul className="space-y-2.5">
                  {brochure.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#0E3B25]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#3FA34D] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
                <div className="p-2.5 sm:p-3 rounded-xl bg-[#F6F9F6] border border-[#D8E6DC]">
                  <p className="font-mono text-[10px] uppercase text-[#4A6155]">Length</p>
                  <p className="text-xs sm:text-sm font-medium text-[#0E3B25] mt-0.5">{brochure.pages}</p>
                </div>
                <div className="p-2.5 sm:p-3 rounded-xl bg-[#F6F9F6] border border-[#D8E6DC]">
                  <p className="font-mono text-[10px] uppercase text-[#4A6155]">Format</p>
                  <p className="text-xs sm:text-sm font-medium text-[#0E3B25] mt-0.5">{brochure.fileSize}</p>
                </div>
                <div className="p-2.5 sm:p-3 rounded-xl bg-[#F6F9F6] border border-[#D8E6DC]">
                  <p className="font-mono text-[10px] uppercase text-[#4A6155]">Edition</p>
                  <p className="text-xs sm:text-sm font-medium text-[#0E3B25] mt-0.5">{brochure.edition}</p>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#D8E6DC] flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3">
              {brochure.pdfUrl ? (
                <a
                  href={brochure.pdfUrl}
                  download
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-2.5 rounded-full bg-[#3FA34D] hover:bg-[#0E3B25] text-white text-sm font-medium transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Full PDF</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-2.5 rounded-full bg-[#3FA34D] hover:bg-[#0E3B25] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save Summary PDF</span>
                </button>
              )}

              <p className="text-xs text-[#4A6155] text-center sm:text-right">
                {COMPANY_INFO.contact.email}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
