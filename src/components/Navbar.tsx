import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Company', path: '/company' },
  { label: 'Products', path: '/products' },
  { label: 'Brochures', path: '/brochures' },
  { label: 'Contact', path: '/contact' },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#FAF9F6]/95 backdrop-blur-xl border-b border-[#E6E0D6] shadow-[0_6px_30px_-14px_rgba(28,27,25,0.12)] py-2.5'
            : 'bg-[#FAF9F6]/88 backdrop-blur-md border-b border-[#E6E0D6]/50 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center group focus:outline-none"
            aria-label="Maxeco Home"
          >
            <img
              src={COMPANY_INFO.logoPath}
              alt="Maxeco — Luxurious ecological building solutions"
              className={`logo-multiply w-auto object-contain transition-all duration-300 ${
                scrolled ? 'h-10 sm:h-11' : 'h-11 sm:h-12'
              }`}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.path);

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-4 py-2 text-[13.5px] tracking-[0.04em] uppercase font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#1E3211]'
                      : 'text-[#56493C] hover:text-[#1C1B19]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute left-4 right-4 bottom-0.5 h-[2px] bg-[#6DA323] rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1C1B19] text-[#FAF9F6] text-[13px] font-medium tracking-[0.02em] hover:bg-[#6DA323] transition-colors duration-300 group"
            >
              <span>Inquire Now</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2.5 rounded-full border border-[#D1C7B8] text-[#1C1B19] hover:border-[#6DA323] hover:text-[#6DA323] transition-colors"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
            className="fixed inset-x-0 top-[68px] z-40 lg:hidden bg-[#FAF9F6]/98 backdrop-blur-xl border-b border-[#E6E0D6] shadow-2xl"
          >
            <nav className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-2">
              {NAV_LINKS.map((link, idx) => {
                const isActive =
                  link.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(link.path);

                return (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05, ease: ARCHITECTURAL_EASE }}
                  >
                    <Link
                      to={link.path}
                      className={`flex items-center justify-between py-3.5 px-4 rounded-xl text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#E5F2D2]/60 text-[#1E3211]'
                          : 'text-[#352E27] hover:bg-[#F3F0EA]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-xs text-[#8B7964]">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}

              <div className="pt-4 mt-2 border-t border-[#E6E0D6]">
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#6DA323] text-white text-sm font-medium"
                >
                  <span>Request Consultation & Samples</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
