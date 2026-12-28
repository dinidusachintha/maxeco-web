import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Leaf, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#040E1A] text-white border-t border-white/10">
      {/* Executive Top Action Strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#4ADE80]">
              Architectural &amp; Mineral Excellence
            </p>
            <h2 className="text-2xl sm:text-3xl font-light text-white">
              Building enduring spaces with{' '}
              <span className="font-editorial italic text-[#4ADE80]">
                precision &amp; sustainability
              </span>
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#16A34A] hover:bg-white hover:text-[#07172B] text-white text-sm font-medium transition-colors shrink-0 w-full sm:w-auto"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-12 sm:pt-14 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-9 sm:gap-12 pb-10 sm:pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              href="/"
              className="inline-flex bg-white px-4 py-2.5 rounded-2xl shadow-sm"
            >
              <img
                src={COMPANY_INFO.logoPath}
                alt="Company Logo"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-white/70 max-w-sm">
              Economical, ecological, and luxurious building finishing solutions and
              high-purity industrial minerals engineered with cutting-edge technology.
            </p>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/8 border border-white/12 text-white/85 text-xs font-medium">
              <Leaf className="w-3.5 h-3.5 text-[#4ADE80]" />
              <span>Committed to Low-Impact Ecological Manufacturing</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-[#4ADE80]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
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
                    className="text-white/75 hover:text-[#4ADE80] transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Solutions */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-[#4ADE80]">
              Core Solutions
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link
                  href="/products?category=Plasters%20%26%20Finishes"
                  className="hover:text-[#4ADE80] transition-colors"
                >
                  Ready-Mix Wall Plaster &amp; Skim Coat
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Tile%20Adhesives"
                  className="hover:text-[#4ADE80] transition-colors"
                >
                  TileFix &amp; HighBond Tile Adhesives
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Titanium%20Systems"
                  className="hover:text-[#4ADE80] transition-colors"
                >
                  GLORY TITA-CEMENT Systems
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Industrial%20Minerals"
                  className="hover:text-[#4ADE80] transition-colors"
                >
                  Dolomite &amp; Calcium Carbonate
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-[#4ADE80]">
              Connect With Us
            </h3>
            <ul className="space-y-3.5 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                <span className="leading-snug">
                  {COMPANY_INFO.contact.addressLine1}
                  <br />
                  <span className="text-white/55 text-xs">
                    {COMPANY_INFO.contact.addressLine2}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#4ADE80] shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.contact.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#4ADE80] shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.contact.email}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-white/55 text-center sm:text-left">
          <p>
            © {currentYear} {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <p className="font-editorial italic text-base text-white/80">
            &ldquo;{COMPANY_INFO.tagline}&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
};
