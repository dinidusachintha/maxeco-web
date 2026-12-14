'use client';

import React, { useState } from 'react';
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
  PageTransition,
  Reveal,
} from '@/components/MotionPrimitives';
import { COMPANY_INFO } from '@/data/company';
import { PRODUCTS } from '@/data/products';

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageTransition>
      {/* Header Band */}
      <section className="pt-36 sm:pt-40 pb-16 bg-[#F3F0EA] bg-arch-grid border-b border-[#E6E0D6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#6DA323]">
              <span className="w-8 h-[1.5px] bg-[#6DA323]" />
              <span>Contact Maxeco</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#1C1B19] leading-[1.08]">
              Let&apos;s build something{' '}
              <span className="font-editorial italic text-[#6DA323]">
                extraordinary together
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[#56493C] leading-relaxed max-w-2xl">
              Reach out to {COMPANY_INFO.legalName} for product quotations, technical
              consultations, distributor partnerships, or custom mineral supply across
              construction, animal feed, and industrial sectors.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Contact Split */}
      <section className="py-20 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Direct Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal>
                <div className="p-8 rounded-3xl bg-white border border-[#E6E0D6] space-y-6">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#6DA323]">
                      Direct Channels
                    </p>
                    <h2 className="text-2xl font-medium text-[#1C1B19] mt-1">
                      Connect with our advisors
                    </h2>
                  </div>

                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-2xl bg-[#F3F0EA] text-[#6DA323] flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-[#8B7964]">
                          Head Office &amp; Plant
                        </p>
                        <p className="text-sm font-medium text-[#1C1B19] mt-0.5">
                          {COMPANY_INFO.contact.addressLine1}
                        </p>
                        <p className="text-sm text-[#56493C]">
                          {COMPANY_INFO.contact.addressLine2}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-2xl bg-[#F3F0EA] text-[#6DA323] flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-[#8B7964]">
                          Phone &amp; Sales Hotline
                        </p>
                        <p className="text-sm font-medium text-[#1C1B19] mt-0.5">
                          {COMPANY_INFO.contact.phone}
                        </p>
                        <p className="text-sm text-[#56493C]">
                          Hotline: {COMPANY_INFO.contact.hotline}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-2xl bg-[#F3F0EA] text-[#6DA323] flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-[#8B7964]">
                          Email
                        </p>
                        <p className="text-sm font-medium text-[#1C1B19] mt-0.5">
                          {COMPANY_INFO.contact.email}
                        </p>
                        <p className="text-sm text-[#56493C]">
                          Sales: {COMPANY_INFO.contact.salesEmail}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-2xl bg-[#F3F0EA] text-[#6DA323] flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-[#8B7964]">
                          Business Hours
                        </p>
                        <p className="text-sm text-[#352E27] mt-0.5">
                          {COMPANY_INFO.contact.workingHours}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="p-7 rounded-3xl bg-[#1A2017] text-[#FAF9F6] space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8BC04A]">
                    Collaboration Promise
                  </p>
                  <p className="font-editorial italic text-2xl text-[#CCE5AA]">
                    &ldquo;{COMPANY_INFO.tagline}&rdquo;
                  </p>
                  <p className="text-sm text-[#B8B2A6] leading-relaxed">
                    Whether you require on-site plaster consultations, commercial project
                    tenders, or consistent industrial mineral supply, our specialists
                    respond promptly with tailored proposals.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Right Interactive Inquiry Form */}
            <div className="lg:col-span-7">
              <Reveal direction="left">
                <div className="p-7 sm:p-10 rounded-3xl bg-white border border-[#E6E0D6] shadow-[0_24px_60px_-28px_rgba(28,27,25,0.12)]">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
                      className="py-14 text-center space-y-5"
                    >
                      <div className="w-16 h-16 rounded-full bg-[#E5F2D2] text-[#426616] flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl font-medium text-[#1C1B19]">
                        Thank you, {formState.name || 'valued partner'}!
                      </h3>
                      <p className="text-sm sm:text-base text-[#56493C] max-w-md mx-auto leading-relaxed">
                        Your inquiry regarding{' '}
                        <span className="font-medium text-[#1C1B19]">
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
                        className="px-6 py-3 rounded-full bg-[#1C1B19] hover:bg-[#6DA323] text-white text-sm font-medium transition-colors cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#6DA323]">
                          Project &amp; Supply Inquiry
                        </p>
                        <h2 className="text-2xl font-medium text-[#1C1B19] mt-1">
                          Send us a message
                        </h2>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-name"
                            className="text-xs font-medium text-[#352E27]"
                          >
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
                            className="w-full px-4 py-3 rounded-xl bg-[#FAF9F6] border border-[#D1C7B8] text-sm text-[#1C1B19] focus:outline-none focus:border-[#6DA323] focus:bg-white transition-colors"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-company"
                            className="text-xs font-medium text-[#352E27]"
                          >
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
                            className="w-full px-4 py-3 rounded-xl bg-[#FAF9F6] border border-[#D1C7B8] text-sm text-[#1C1B19] focus:outline-none focus:border-[#6DA323] focus:bg-white transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-email"
                            className="text-xs font-medium text-[#352E27]"
                          >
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
                            className="w-full px-4 py-3 rounded-xl bg-[#FAF9F6] border border-[#D1C7B8] text-sm text-[#1C1B19] focus:outline-none focus:border-[#6DA323] focus:bg-white transition-colors"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-phone"
                            className="text-xs font-medium text-[#352E27]"
                          >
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
                            placeholder="+94 77 000 0000"
                            className="w-full px-4 py-3 rounded-xl bg-[#FAF9F6] border border-[#D1C7B8] text-sm text-[#1C1B19] focus:outline-none focus:border-[#6DA323] focus:bg-white transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-sector"
                            className="text-xs font-medium text-[#352E27]"
                          >
                            Industry Sector
                          </label>
                          <select
                            id="contact-sector"
                            value={formState.sector}
                            onChange={(e) =>
                              setFormState({ ...formState, sector: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-[#FAF9F6] border border-[#D1C7B8] text-sm text-[#1C1B19] focus:outline-none focus:border-[#6DA323] focus:bg-white transition-colors"
                          >
                            <option>Building &amp; Construction</option>
                            <option>Architecture &amp; Interior Design</option>
                            <option>Animal Feed &amp; Agriculture</option>
                            <option>Industrial &amp; Mineral Manufacturing</option>
                            <option>Dealership &amp; Distribution</option>
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-product"
                            className="text-xs font-medium text-[#352E27]"
                          >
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
                            className="w-full px-4 py-3 rounded-xl bg-[#FAF9F6] border border-[#D1C7B8] text-sm text-[#1C1B19] focus:outline-none focus:border-[#6DA323] focus:bg-white transition-colors"
                          >
                            {initialProduct && (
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
                        <label
                          htmlFor="contact-message"
                          className="text-xs font-medium text-[#352E27]"
                        >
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
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF9F6] border border-[#D1C7B8] text-sm text-[#1C1B19] focus:outline-none focus:border-[#6DA323] focus:bg-white transition-colors resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-b from-[#77B128] to-[#5F921C] hover:from-[#6DA323] hover:to-[#4F7B15] text-white text-sm font-medium transition-all shadow-[0_12px_28px_-10px_rgba(109,163,35,0.55)] cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Submit Inquiry</span>
                      </button>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
