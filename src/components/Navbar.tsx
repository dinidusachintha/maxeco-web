'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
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
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-400 px-3 sm:px-6 ${
          scrolled ? 'top-2.5 sm:top-3.5' : 'top-3 sm:top-5'
        }`}
      >
        <div
          className={`relative max-w-7xl mx-auto transition-all duration-400 ${
            scrolled
              ? 'rounded-2xl sm:rounded-full glass-nav-dark-scrolled py-2 px-3.5 sm:px-5 border border-white/15'
              : 'py-1.5 px-1 sm:px-2'
          }`}
        >
          <div className="relative flex items-center justify-between gap-4">
            {/* Left: Crisp Brand Logo Plinth */}
            <Link
              href="/"
              className="flex items-center shrink-0 rounded-full bg-white/95 hover:bg-white px-3 sm:px-3.5 py-1.5 shadow-[0_6px_20px_-6px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600]"
              aria-label="Home"
            >
              <img
                src={COMPANY_INFO.logoPath}
                alt="Findo360 by AI Desk — Company Logo"
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </Link>

            {/* Center: Reference-Style Dark Frosted Glass Pill Dock */}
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

            {/* Right: Minimalist "Start a project →" Link (Reference Style) & Mobile Trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-white/90 hover:text-[#FFD600] text-[13.5px] font-medium tracking-[0.01em] transition-colors duration-200 group"
              >
                <span>Start a project</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden w-11 h-11 rounded-full bg-[#151515]/85 backdrop-blur-xl border border-white/20 text-white hover:border-[#FFD600] hover:text-[#FFD600] shadow-md flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Toggle Navigation Menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Dark Frosted Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 lg:hidden bg-[#040E1A]/55 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
              className="fixed inset-x-3 sm:inset-x-6 top-[74px] sm:top-[84px] z-50 lg:hidden max-h-[calc(100dvh-92px)] overflow-y-auto rounded-3xl glass-nav-dark-scrolled border border-white/15"
            >
              <nav className="p-4 sm:p-5 flex flex-col gap-1.5" aria-label="Mobile Navigation">
                {NAV_LINKS.map((link, idx) => {
                  const isActive =
                    link.path === '/'
                      ? pathname === '/'
                      : pathname.startsWith(link.path);

                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: idx * 0.04,
                        ease: ARCHITECTURAL_EASE,
                      }}
                    >
                      <Link
                        href={link.path}
                        className={`flex items-center justify-between py-3.5 px-4 rounded-2xl text-[15px] font-medium transition-colors ${
                          isActive
                            ? 'bg-white/16 text-white border border-white/15'
                            : 'text-white/80 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          {isActive && (
                            <span className="w-2 h-2 rounded-full bg-[#FFD600]" />
                          )}
                          {link.label}
                        </span>
                        <span
                          className={`font-mono text-xs ${
                            isActive ? 'text-[#FFD600]' : 'text-white/45'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}

                <div className="pt-3 mt-2 border-t border-white/12">
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#FFD600] hover:bg-[#FF6B00] text-[#080808] hover:text-white text-sm font-semibold transition-colors"
                  >
                    <span>Start a project</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
