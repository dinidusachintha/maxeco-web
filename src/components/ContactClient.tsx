'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {
  ARCHITECTURAL_EASE,
  BlurScaleReveal,
  HorizonSlideReveal,
  LandingCurtainReveal,
  PageTransition,
} from '@/components/MotionPrimitives';
import { COMPANY_INFO } from '@/data/company';
import { PRODUCTS } from '@/data/products';

const FIELD_CLASS =
  'w-full px-4 py-3 rounded-xl bg-[#F4F7FA] border border-[#CBD5E1] text-base sm:text-sm text-[#07172B] placeholder:text-[#64748B] focus:outline-none focus:border-[#07172B] focus:bg-white transition-colors';

export const ContactClient: React.FC = () => {
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get('product') || '';

  const [formState, setFormState] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    sector: 'Building & Construction',
    productInterest: initialProduct || 'General Product Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialProduct) {
      setFormState((prev) => ({
        ...prev,
        productInterest: initialProduct,
      }));
    }
  }, [initialProduct]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageTransition>
      {/* Midnight Navy Concierge Header */}
      <section className="pt-28 sm:pt-36 lg:pt-40 pb-24 sm:pb-28 bg-[#07172B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <LandingCurtainReveal className="max-w-3xl space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono uppercase tracking-[0.18em] text-[#4ADE80]">
              <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
              <span>Contact Maxeco</span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.06]">
              Let&apos;s build something{' '}
              <span className="font-editorial italic text-[#4ADE80]">
                extraordinary together
              </span>
            </h1>
            <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
              Reach out to {COMPANY_INFO.legalName} for product quotations, technical
              consultations, distributor partnerships, or custom mineral supply across
              construction, animal feed, and industrial sectors.
            </p>
          </LandingCurtainReveal>
        </div>
      </section>

      {/* Overlapping Executive Contact Concierge Split */}
      <section className="pb-16 sm:pb-24 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="-mt-14 rounded-3xl overflow-hidden bg-white border border-[#E2E8F0] shadow-[0_32px_70px_-30px_rgba(7,23,43,0.22)] grid grid-cols-1 lg:grid-cols-12">
            {/* Left Dark Navy Concierge Panel */}
            <HorizonSlideReveal
              from="left"
              className="lg:col-span-5 bg-[#0E2442] text-white p-6 sm:p-10 flex flex-col justify-between gap-10"
            >
              <div className="space-y-7">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#4ADE80]">
                    Direct Channels
                  </p>
                  <h2 className="text-2xl font-medium text-white mt-1">
                    Connect with our advisors
                  </h2>
                </div>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/12 text-[#4ADE80] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-white/55">
                        Head Office &amp; Plant
                      </p>
                      <p className="text-sm font-medium text-white mt-0.5">
                        {COMPANY_INFO.contact.addressLine1}
                      </p>
                      <p className="text-sm text-white/75">
                        {COMPANY_INFO.contact.addressLine2}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/12 text-[#4ADE80] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-white/55">
                        Phone &amp; Sales Hotline
                      </p>
                      <a
                        href={`tel:${COMPANY_INFO.contact.phone.replace(/\s+/g, '')}`}
                        className="block text-sm font-medium text-white hover:text-[#4ADE80] transition-colors mt-0.5"
                      >
                        {COMPANY_INFO.contact.phone}
                      </a>
                      {COMPANY_INFO.contact.hotline &&
                        COMPANY_INFO.contact.hotline !== COMPANY_INFO.contact.phone && (
                          <p className="text-sm text-white/75">
                            Hotline: {COMPANY_INFO.contact.hotline}
                          </p>
                        )}
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/12 text-[#4ADE80] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-white/55">
                        Email
                      </p>
                      <a
                        href={`mailto:${COMPANY_INFO.contact.email}`}
                        className="block text-sm font-medium text-white hover:text-[#4ADE80] transition-colors mt-0.5"
                      >
                        {COMPANY_INFO.contact.email}
                      </a>
                      {COMPANY_INFO.contact.salesEmail &&
                        COMPANY_INFO.contact.salesEmail !== COMPANY_INFO.contact.email && (
                          <p className="text-sm text-white/75">
                            Sales: {COMPANY_INFO.contact.salesEmail}
                          </p>
                        )}
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/12 text-[#4ADE80] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-white/55">
                        Business Hours
                      </p>
                      <p className="text-sm text-white/85 mt-0.5">
                        {COMPANY_INFO.contact.workingHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#07172B] border border-white/10 space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4ADE80]">
                  Collaboration Promise
                </p>
                <p className="font-editorial italic text-2xl text-white">
                  &ldquo;{COMPANY_INFO.tagline}&rdquo;
                </p>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  Prompt technical consultations, commercial project tenders, and reliable
                  industrial mineral supply tailored to your requirements.
                </p>
              </div>
            </HorizonSlideReveal>

            {/* Right Interactive Inquiry Form */}
            <BlurScaleReveal delay={0.08} className="lg:col-span-7 p-6 sm:p-10 lg:p-12 bg-white">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
                  className="py-16 text-center space-y-5"
                >
                  <div className="w-16 h-16 rounded-full bg-[#ECFDF3] text-[#16A34A] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-medium text-[#07172B]">
                    Thank you, {formState.name || 'valued partner'}!
                  </h3>
                  <p className="text-sm sm:text-base text-[#475569] max-w-md mx-auto leading-relaxed">
                    Your inquiry regarding{' '}
                    <span className="font-medium text-[#07172B]">
                      {formState.productInterest}
                    </span>{' '}
                    has been received. A Maxeco specialist will contact you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState((prev) => ({ ...prev, message: '' }));
                    }}
                    className="px-6 py-3 rounded-full bg-[#07172B] hover:bg-[#16A34A] text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#16A34A]">
                      Project &amp; Supply Inquiry
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-medium text-[#07172B] mt-1">
                      Send us a message
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-xs font-medium text-[#07172B]">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        placeholder="Your full name"
                        className={FIELD_CLASS}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-company" className="text-xs font-medium text-[#07172B]">
                        Company / Organization
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={formState.company}
                        onChange={(e) =>
                          setFormState({ ...formState, company: e.target.value })
                        }
                        placeholder="Architecture studio, builder, etc."
                        className={FIELD_CLASS}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="text-xs font-medium text-[#07172B]">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        placeholder="name@company.com"
                        className={FIELD_CLASS}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-phone" className="text-xs font-medium text-[#07172B]">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState({ ...formState, phone: e.target.value })
                        }
                        placeholder="+94 72 4000 360"
                        className={FIELD_CLASS}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-sector" className="text-xs font-medium text-[#07172B]">
                        Industry Sector
                      </label>
                      <select
                        id="contact-sector"
                        value={formState.sector}
                        onChange={(e) =>
                          setFormState({ ...formState, sector: e.target.value })
                        }
                        className={FIELD_CLASS}
                      >
                        <option>Building &amp; Construction</option>
                        <option>Architecture &amp; Interior Design</option>
                        <option>Animal Feed &amp; Agriculture</option>
                        <option>Industrial &amp; Mineral Manufacturing</option>
                        <option>Dealership &amp; Distribution</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-product" className="text-xs font-medium text-[#07172B]">
                        Product / Topic of Interest
                      </label>
                      <select
                        id="contact-product"
                        value={formState.productInterest}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            productInterest: e.target.value,
                          })
                        }
                        className={FIELD_CLASS}
                      >
                        {initialProduct &&
                          !PRODUCTS.some((p) => p.name === initialProduct) && (
                            <option value={initialProduct}>{initialProduct}</option>
                          )}
                        <option value="General Product Inquiry">
                          General Product Inquiry
                        </option>
                        {PRODUCTS.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                        <option value="Bulk Mineral Supply (Dolomite / Calcite / Feldspar / Clay)">
                          Bulk Mineral Supply (Dolomite / Calcite / Feldspar / Clay)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-xs font-medium text-[#07172B]">
                      Project Details / Inquiry Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      placeholder="Tell us about your project volume, required products, delivery location, or technical questions..."
                      className={`${FIELD_CLASS} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#16A34A] hover:bg-[#07172B] text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </button>
                </form>
              )}
            </BlurScaleReveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
