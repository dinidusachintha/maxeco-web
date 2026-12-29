'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Company', path: '/company' },
  { label: 'Products', path: '/products' },
  { label: 'Brochures', path: '/brochures' },
  { label: 'Contact', path: '/contact' },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('lenis-stopped');
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.documentElement.classList.remove('lenis-stopped');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-[60] transition-all duration-300 px-3 sm:px-6 ${
          scrolled ? 'top-2 sm:top-3.5' : 'top-3 sm:top-5'
        }`}
      >
        <div
          className={`relative max-w-7xl mx-auto transition-all duration-300 ${
            scrolled && !mobileOpen
              ? 'rounded-2xl sm:rounded-full glass-nav-dark-scrolled py-2 px-3 sm:px-5 border border-white/15'
              : 'py-1.5 px-1 sm:px-2'
          }`}
        >
          <div className="relative flex items-center justify-between gap-3">
            {/* Left: Crisp Brand Logo Plinth */}
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center shrink-0 rounded-full bg-white/95 hover:bg-white px-3 sm:px-3.5 py-1.5 shadow-[0_6px_20px_-6px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600]"
              aria-label="Home"
            >
              <img
                src={COMPANY_INFO.logoPath}
                alt="Findo360 by AI Desk — Company Logo"
                className="h-6 sm:h-8 w-auto object-contain"
              />
            </Link>

            {/* Center: Desktop Frosted Glass Pill Dock */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-1 p-1.5 rounded-full glass-pill-dark border border-white/15"
            >
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.path === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.path);

                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`relative isolate px-5 py-2 rounded-full text-[13px] tracking-[0.02em] font-medium transition-colors duration-200 select-none ${
                      isActive
                        ? 'text-white'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="hero-glass-nav-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-white/18 border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] z-0"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right: Desktop CTA & Mobile Morphing Hamburger Trigger (44x44px Touch Target) */}
            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-white/90 hover:text-[#FFD600] text-[13.5px] font-medium tracking-[0.01em] transition-colors duration-200 group"
              >
                <span>Start a project</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden relative w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-[#151515]/90 border border-white/20 hover:border-[#FFD600] active:scale-95 text-white shadow-md flex flex-col items-center justify-center gap-[5px] transition-colors cursor-pointer"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-overlay"
              >
                <motion.span
                  animate={
                    mobileOpen
                      ? { rotate: 45, y: 6.5, backgroundColor: '#FFD600' }
                      : { rotate: 0, y: 0, backgroundColor: '#FFFFFF' }
                  }
                  transition={{ duration: 0.26, ease: ARCHITECTURAL_EASE }}
                  className="block w-5 h-[1.8px] rounded-full origin-center"
                />
                <motion.span
                  animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.18 }}
                  className="block w-5 h-[1.8px] rounded-full bg-white"
                />
                <motion.span
                  animate={
                    mobileOpen
                      ? { rotate: -45, y: -6.5, backgroundColor: '#FFD600' }
                      : { rotate: 0, y: 0, backgroundColor: '#FFFFFF' }
                  }
                  transition={{ duration: 0.26, ease: ARCHITECTURAL_EASE }}
                  className="block w-5 h-[1.8px] rounded-full origin-center"
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Cinematic Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-overlay"
            data-lenis-prevent
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
            className="fixed inset-0 z-50 lg:hidden h-[100dvh] w-full bg-[#080808]/98 backdrop-blur-lg flex flex-col justify-between overflow-y-auto pt-24 pb-8 px-5 sm:px-8"
          >
            {/* Subtle top ambient accent hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#FFD600] via-[#FF6B00] to-transparent"
            />

            <nav
              className="flex flex-col divide-y divide-white/10 my-auto py-4"
              aria-label="Mobile Navigation"
            >
              {NAV_LINKS.map((link, idx) => {
                const isActive =
                  link.path === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.path);

                return (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{
                      duration: 0.32,
                      delay: 0.04 + idx * 0.045,
                      ease: ARCHITECTURAL_EASE,
                    }}
                  >
                    <Link
                      href={link.path}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between min-h-[60px] py-3.5 px-2 text-2xl sm:text-3xl font-normal tracking-tight transition-colors active:opacity-75 ${
                        isActive ? 'text-[#FFD600]' : 'text-white/85 hover:text-white'
                      }`}
                    >
                      <span className="inline-flex items-center gap-3.5">
                        <span
                          className={`font-mono text-xs tracking-[0.2em] ${
                            isActive ? 'text-[#FF6B00]' : 'text-[#A5A5A5]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span>{link.label}</span>
                      </span>
                      <ArrowRight
                        className={`w-5 h-5 transition-transform ${
                          isActive ? 'text-[#FFD600] translate-x-0.5' : 'text-white/35'
                        }`}
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Bottom Touch-Friendly Actions & Direct Contact */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34, delay: 0.24, ease: ARCHITECTURAL_EASE }}
              className="space-y-4 pt-5 border-t border-white/12"
            >
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full min-h-[50px] inline-flex items-center justify-center gap-2.5 py-3.5 px-6 bg-[#FFD600] active:bg-[#FF6B00] text-[#080808] active:text-white text-sm font-semibold transition-colors glow-yellow-btn"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#A5A5A5]">
                <a
                  href={`tel:${COMPANY_INFO.contact.phone.replace(/\s+/g, '')}`}
                  className="min-h-[44px] px-3.5 bg-[#151515] border border-white/10 flex items-center gap-2.5 text-white/85 active:border-[#FFD600]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#FF6B00] shrink-0" />
                  <span>{COMPANY_INFO.contact.phone}</span>
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.contact.email}`}
                  className="min-h-[44px] px-3.5 bg-[#151515] border border-white/10 flex items-center gap-2.5 text-white/85 active:border-[#FFD600] truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-[#FFD600] shrink-0" />
                  <span className="truncate">{COMPANY_INFO.contact.email}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
