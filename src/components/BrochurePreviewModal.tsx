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
            className="absolute inset-0 bg-[#040E1A]/65 backdrop-blur-sm"
          />

          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
            className="relative z-10 w-full max-w-2xl rounded-3xl bg-white border border-[#E2E8F0] shadow-2xl overflow-hidden"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close brochure preview"
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-[#F4F7FA] hover:bg-[#07172B] hover:text-white text-[#07172B] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div data-lenis-prevent className="max-h-[90dvh] overflow-y-auto p-5 sm:p-10">

            <div className="flex flex-wrap items-center justify-between gap-3 pr-10 pb-5 sm:pb-6 border-b border-[#E2E8F0]">
              <div className="inline-flex items-center px-3 py-1.5 rounded-xl bg-[#080808]">
                <img
                  src={COMPANY_INFO.logoPath}
                  alt="Findo360 by AI Desk — Company Logo"
                  className="h-7 sm:h-8 w-auto object-contain"
                />
              </div>
              <span className="px-3 py-1 rounded-full bg-[#07172B] font-mono text-[11px] sm:text-xs text-white">
                {brochure.code}
              </span>
            </div>

            <div className="py-6 space-y-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#16A34A]">
                  {brochure.category} · {brochure.edition}
                </p>
                <h2 className="text-2xl font-medium text-[#07172B] mt-1">
                  {brochure.title}
                </h2>
              </div>

              <p className="text-sm text-[#475569] leading-relaxed">
                {brochure.summary}
              </p>

              <div className="p-5 rounded-2xl bg-[#F4F7FA] border border-[#E2E8F0] space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#64748B]">
                  Document Contents
                </h3>
                <ul className="space-y-2.5">
                  {brochure.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#07172B]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
                <div className="p-2.5 sm:p-3 rounded-xl bg-[#F4F7FA] border border-[#E2E8F0]">
                  <p className="font-mono text-[10px] uppercase text-[#64748B]">Length</p>
                  <p className="text-xs sm:text-sm font-medium text-[#07172B] mt-0.5">{brochure.pages}</p>
                </div>
                <div className="p-2.5 sm:p-3 rounded-xl bg-[#F4F7FA] border border-[#E2E8F0]">
                  <p className="font-mono text-[10px] uppercase text-[#64748B]">Format</p>
                  <p className="text-xs sm:text-sm font-medium text-[#07172B] mt-0.5">{brochure.fileSize}</p>
                </div>
                <div className="p-2.5 sm:p-3 rounded-xl bg-[#F4F7FA] border border-[#E2E8F0]">
                  <p className="font-mono text-[10px] uppercase text-[#64748B]">Edition</p>
                  <p className="text-xs sm:text-sm font-medium text-[#07172B] mt-0.5">{brochure.edition}</p>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3">
              {brochure.pdfUrl ? (
                <a
                  href={brochure.pdfUrl}
                  download
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-2.5 rounded-full bg-[#16A34A] hover:bg-[#07172B] text-white text-sm font-medium transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Full PDF</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-2.5 rounded-full bg-[#16A34A] hover:bg-[#07172B] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save Summary PDF</span>
                </button>
              )}

              <p className="text-xs text-[#64748B] text-center sm:text-right">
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
