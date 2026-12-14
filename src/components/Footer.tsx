import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Leaf, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#181A16] text-[#E6E0D6] border-t-2 border-[#6DA323]/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              href="/"
              className="inline-flex bg-[#FAF9F6]/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-sm border border-white/40"
            >
              <img
                src={COMPANY_INFO.logoPath}
                alt="Maxeco Minerals & Coatings"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-[#B8B2A6] max-w-sm">
              Economical, ecological, and luxurious building finishing solutions and
              high-purity industrial minerals engineered with cutting-edge technology.
            </p>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#6DA323]/15 border border-[#6DA323]/30 text-[#ABD278] text-xs font-medium">
              <Leaf className="w-3.5 h-3.5" />
              <span>Committed to Low-Impact Ecological Manufacturing</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-[#8B7964]">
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
                    className="text-[#D1C7B8] hover:text-[#8BC04A] transition-colors inline-flex items-center gap-1 group"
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
            <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-[#8B7964]">
              Core Solutions
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D1C7B8]">
              <li>
                <Link
                  href="/products?category=Plasters%20%26%20Finishes"
                  className="hover:text-[#8BC04A] transition-colors"
                >
                  Ready-Mix Wall Plaster &amp; Skim Coat
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Tile%20%26%20Titanium%20Systems"
                  className="hover:text-[#8BC04A] transition-colors"
                >
                  Tile Mortar &amp; Titanium Cement
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Waterproofing"
                  className="hover:text-[#8BC04A] transition-colors"
                >
                  Waterproofing Systems
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Industrial%20Minerals"
                  className="hover:text-[#8BC04A] transition-colors"
                >
                  Dolomite, Calcite, Feldspar &amp; Clay
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-[#8B7964]">
              Connect With Us
            </h3>
            <ul className="space-y-3.5 text-sm text-[#D1C7B8]">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#8BC04A] shrink-0 mt-0.5" />
                <span className="leading-snug">
                  {COMPANY_INFO.contact.addressLine1}
                  <br />
                  <span className="text-[#9E988C] text-xs">
                    {COMPANY_INFO.contact.addressLine2}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#8BC04A] shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.contact.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#8BC04A] shrink-0" />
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
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8E887D]">
          <p>
            © {currentYear} {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <p className="font-editorial italic text-sm text-[#B2A38E]">
            &ldquo;{COMPANY_INFO.tagline}&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
};
