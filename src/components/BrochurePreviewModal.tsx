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
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={brochure.title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#141612]/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.32, ease: ARCHITECTURAL_EASE }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#E6E0D6] shadow-2xl p-6 sm:p-10"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close brochure preview"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F3F0EA] hover:bg-[#1C1B19] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Branded Spec Header */}
            <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#E6E0D6]">
              <img
                src={COMPANY_INFO.logoPath}
                alt="Maxeco"
                className="h-9 w-auto object-contain"
              />
              <span className="px-3 py-1 rounded-full bg-[#F3F0EA] font-mono text-xs text-[#56493C]">
                {brochure.code}
              </span>
            </div>

            <div className="py-6 space-y-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#6DA323]">
                  {brochure.category} · {brochure.edition}
                </p>
                <h2 className="text-2xl font-medium text-[#1C1B19] mt-1">
                  {brochure.title}
                </h2>
              </div>

              <p className="text-sm text-[#56493C] leading-relaxed">
                {brochure.summary}
              </p>

              <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-[#E6E0D6] space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#8B7964]">
                  Document Contents
                </h3>
                <ul className="space-y-2.5">
                  {brochure.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#352E27]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#6DA323] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl bg-[#F3F0EA]">
                  <p className="font-mono text-[10px] uppercase text-[#8B7964]">Length</p>
                  <p className="text-sm font-medium text-[#1C1B19] mt-0.5">{brochure.pages}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#F3F0EA]">
                  <p className="font-mono text-[10px] uppercase text-[#8B7964]">Format</p>
                  <p className="text-sm font-medium text-[#1C1B19] mt-0.5">{brochure.fileSize}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#F3F0EA]">
                  <p className="font-mono text-[10px] uppercase text-[#8B7964]">Edition</p>
                  <p className="text-sm font-medium text-[#1C1B19] mt-0.5">{brochure.edition}</p>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#E6E0D6] flex flex-wrap items-center justify-between gap-3">
              {brochure.pdfUrl ? (
                <a
                  href={brochure.pdfUrl}
                  download
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#6DA323] hover:bg-[#558418] text-white text-sm font-medium transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Full PDF</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#6DA323] hover:bg-[#558418] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save Summary PDF</span>
                </button>
              )}

              <p className="text-xs text-[#8B7964]">
                {COMPANY_INFO.contact.email}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
