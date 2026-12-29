import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Leaf, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-30 bg-[#080808] text-white border-t border-white/10">
      {/* Main Footer Grid — Compact on Mobile, Spacious 12-Col on Desktop */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 pb-6 sm:pt-14 sm:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 pb-6 sm:pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-3 sm:space-y-5">
            <Link
              href="/"
              className="inline-flex bg-white px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-xl sm:rounded-2xl shadow-sm"
            >
              <img
                src={COMPANY_INFO.logoPath}
                alt="Company Logo"
                className="h-7 sm:h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-xs sm:text-sm leading-relaxed text-white/65 max-w-sm">
              Economical, ecological, and luxurious building finishing solutions and
              high-purity industrial minerals.
            </p>
            <div className="hidden sm:inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/8 border border-white/12 text-white/85 text-xs font-medium">
              <Leaf className="w-3.5 h-3.5 text-[#FFD600]" />
              <span>Committed to Low-Impact Ecological Manufacturing</span>
            </div>
          </div>

          {/* Mobile 2-Column Compact Wrapper for Navigation + Solutions */}
          <div className="grid grid-cols-2 gap-5 sm:gap-8 lg:contents">
            {/* Navigation */}
            <div className="lg:col-span-2 space-y-2.5 sm:space-y-4">
              <h3 className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.16em] text-[#FFD600]">
                Navigation
              </h3>
              <ul className="space-y-1.5 sm:space-y-2.5 text-xs sm:text-sm">
                {[
                  { label: 'Home', href: '/' },
                  { label: 'Company', href: '/company' },
                  { label: 'Products', href: '/products' },
                  { label: 'Brochures', href: '/brochures' },
                  { label: 'Contact', href: '/contact' },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="py-0.5 text-white/75 hover:text-[#FFD600] transition-colors inline-flex items-center gap-1 group"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all hidden sm:inline" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Core Solutions */}
            <div className="lg:col-span-3 space-y-2.5 sm:space-y-4">
              <h3 className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.16em] text-[#FFD600]">
                Core Solutions
              </h3>
              <ul className="space-y-1.5 sm:space-y-2.5 text-xs sm:text-sm text-white/75">
                <li>
                  <Link
                    href="/products?category=Plasters%20%26%20Finishes"
                    className="py-0.5 inline-flex items-center hover:text-[#FFD600] transition-colors"
                  >
                    Wall Plaster &amp; Skim Coat
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products?category=Tile%20Adhesives"
                    className="py-0.5 inline-flex items-center hover:text-[#FFD600] transition-colors"
                  >
                    TileFix &amp; HighBond
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products?category=Titanium%20Systems"
                    className="py-0.5 inline-flex items-center hover:text-[#FFD600] transition-colors"
                  >
                    GLORY TITA-CEMENT
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products?category=Industrial%20Minerals"
                    className="py-0.5 inline-flex items-center hover:text-[#FFD600] transition-colors"
                  >
                    Industrial Minerals
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-2.5 sm:space-y-4">
            <h3 className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.16em] text-[#FFD600]">
              Connect With Us
            </h3>
            <ul className="space-y-2 sm:space-y-3.5 text-xs sm:text-sm text-white/75">
              <li className="flex items-start gap-2.5 sm:gap-3">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                <span className="leading-snug">
                  {COMPANY_INFO.contact.addressLine1},{' '}
                  <span className="text-white/55">
                    {COMPANY_INFO.contact.addressLine2}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5 sm:gap-3">
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF6B00] shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.contact.phone.replace(/\s+/g, '')}`}
                  className="hover:text-[#FFD600] transition-colors"
                >
                  {COMPANY_INFO.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5 sm:gap-3">
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF6B00] shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.contact.email}`}
                  className="hover:text-[#FFD600] transition-colors break-all"
                >
                  {COMPANY_INFO.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-4 sm:pt-7 flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-4 text-[11px] sm:text-xs text-white/55 text-center sm:text-left">
          <p>
            © {currentYear} {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <p className="font-editorial italic text-sm sm:text-base text-white/75">
            &ldquo;{COMPANY_INFO.tagline}&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
};
