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
  BlurScaleReveal,
  ElasticPopReveal,
  HorizonSlideReveal,
  LandingCurtainReveal,
  PageTransition,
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
      {/* Header Band — Refined Pale Sage */}
      <section className="pt-28 sm:pt-36 lg:pt-40 pb-12 sm:pb-16 bg-[#E9F3EC] border-b border-[#D3E5D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <LandingCurtainReveal className="max-w-3xl space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#D8E6DC] text-xs font-mono uppercase tracking-[0.18em] text-[#0E3B25]">
              <span className="w-2 h-2 rounded-full bg-[#3FA34D]" />
              <span>Contact Maxeco</span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#0E3B25] leading-[1.08]">
              Let&apos;s build something{' '}
              <span className="font-editorial italic text-[#3FA34D]">
                extraordinary together
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[#4A6155] leading-relaxed max-w-2xl">
              Reach out to {COMPANY_INFO.legalName} for product quotations, technical
              consultations, distributor partnerships, or custom mineral supply across
              construction, animal feed, and industrial sectors.
            </p>
          </LandingCurtainReveal>
        </div>
      </section>

      {/* Main Contact Split — Crisp Botanical Off-White with Pure White Cards */}
      <section className="py-12 sm:py-20 bg-[#F4F8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Direct Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <HorizonSlideReveal from="left">
                <div className="p-5 sm:p-8 rounded-3xl bg-white border border-[#D3E5D8] shadow-sm space-y-6">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#3FA34D]">
                      Direct Channels
                    </p>
                    <h2 className="text-2xl font-medium text-[#0E3B25] mt-1">
                      Connect with our advisors
                    </h2>
                  </div>

                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-2xl bg-white border border-[#D8E6DC] text-[#3FA34D] flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-[#4A6155]">
                          Head Office &amp; Plant
                        </p>
                        <p className="text-sm font-medium text-[#0E3B25] mt-0.5">
                          {COMPANY_INFO.contact.addressLine1}
                        </p>
                        <p className="text-sm text-[#4A6155]">
                          {COMPANY_INFO.contact.addressLine2}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-2xl bg-white border border-[#D8E6DC] text-[#3FA34D] flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-[#4A6155]">
                          Phone &amp; Sales Hotline
                        </p>
                        <p className="text-sm font-medium text-[#0E3B25] mt-0.5">
                          {COMPANY_INFO.contact.phone}
                        </p>
                        <p className="text-sm text-[#4A6155]">
                          Hotline: {COMPANY_INFO.contact.hotline}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-2xl bg-white border border-[#D8E6DC] text-[#3FA34D] flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-[#4A6155]">
                          Email
                        </p>
                        <p className="text-sm font-medium text-[#0E3B25] mt-0.5">
                          {COMPANY_INFO.contact.email}
                        </p>
                        <p className="text-sm text-[#4A6155]">
                          Sales: {COMPANY_INFO.contact.salesEmail}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-2xl bg-white border border-[#D8E6DC] text-[#3FA34D] flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-[#4A6155]">
                          Business Hours
                        </p>
                        <p className="text-sm text-[#0E3B25] mt-0.5">
                          {COMPANY_INFO.contact.workingHours}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </HorizonSlideReveal>

              <ElasticPopReveal delay={0.12}>
                <div className="p-7 rounded-3xl bg-[#0A2E1D] text-white space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#6BD078]">
                    Collaboration Promise
                  </p>
                  <p className="font-editorial italic text-2xl text-[#EAF5EC]">
                    &ldquo;{COMPANY_INFO.tagline}&rdquo;
                  </p>
                  <p className="text-sm text-white/75 leading-relaxed">
                    Whether you require on-site plaster consultations, commercial project
                    tenders, or consistent industrial mineral supply, our specialists
                    respond promptly with tailored proposals.
                  </p>
                </div>
              </ElasticPopReveal>
            </div>

            {/* Right Interactive Inquiry Form */}
            <div className="lg:col-span-7">
              <BlurScaleReveal delay={0.1}>
                <div className="p-5 sm:p-10 rounded-3xl bg-white border border-[#D8E6DC] shadow-sm">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
                      className="py-14 text-center space-y-5"
                    >
                      <div className="w-16 h-16 rounded-full bg-[#EAF5EC] text-[#3FA34D] flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl font-medium text-[#0E3B25]">
                        Thank you, {formState.name || 'valued partner'}!
                      </h3>
                      <p className="text-sm sm:text-base text-[#4A6155] max-w-md mx-auto leading-relaxed">
                        Your inquiry regarding{' '}
                        <span className="font-medium text-[#0E3B25]">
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
                        className="px-6 py-3 rounded-full bg-[#0E3B25] hover:bg-[#3FA34D] text-white text-sm font-medium transition-colors cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#3FA34D]">
                          Project &amp; Supply Inquiry
                        </p>
                        <h2 className="text-2xl font-medium text-[#0E3B25] mt-1">
                          Send us a message
                        </h2>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-name"
                            className="text-xs font-medium text-[#0E3B25]"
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
                            className="w-full px-4 py-3 rounded-xl bg-[#F6F9F6] border border-[#D8E6DC] text-base sm:text-sm text-[#0E3B25] focus:outline-none focus:border-[#3FA34D] focus:bg-white transition-colors"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-company"
                            className="text-xs font-medium text-[#0E3B25]"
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
                            className="w-full px-4 py-3 rounded-xl bg-[#F6F9F6] border border-[#D8E6DC] text-base sm:text-sm text-[#0E3B25] focus:outline-none focus:border-[#3FA34D] focus:bg-white transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-email"
                            className="text-xs font-medium text-[#0E3B25]"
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
                            className="w-full px-4 py-3 rounded-xl bg-[#F6F9F6] border border-[#D8E6DC] text-base sm:text-sm text-[#0E3B25] focus:outline-none focus:border-[#3FA34D] focus:bg-white transition-colors"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-phone"
                            className="text-xs font-medium text-[#0E3B25]"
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
                            className="w-full px-4 py-3 rounded-xl bg-[#F6F9F6] border border-[#D8E6DC] text-base sm:text-sm text-[#0E3B25] focus:outline-none focus:border-[#3FA34D] focus:bg-white transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-sector"
                            className="text-xs font-medium text-[#0E3B25]"
                          >
                            Industry Sector
                          </label>
                          <select
                            id="contact-sector"
                            value={formState.sector}
                            onChange={(e) =>
                              setFormState({ ...formState, sector: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-[#F6F9F6] border border-[#D8E6DC] text-base sm:text-sm text-[#0E3B25] focus:outline-none focus:border-[#3FA34D] focus:bg-white transition-colors"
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
                            className="text-xs font-medium text-[#0E3B25]"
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
                            className="w-full px-4 py-3 rounded-xl bg-[#F6F9F6] border border-[#D8E6DC] text-base sm:text-sm text-[#0E3B25] focus:outline-none focus:border-[#3FA34D] focus:bg-white transition-colors"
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
                          className="text-xs font-medium text-[#0E3B25]"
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
                          className="w-full px-4 py-3 rounded-xl bg-[#F6F9F6] border border-[#D8E6DC] text-base sm:text-sm text-[#0E3B25] focus:outline-none focus:border-[#3FA34D] focus:bg-white transition-colors resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#3FA34D] hover:bg-[#0E3B25] text-white text-sm font-medium transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Submit Inquiry</span>
                      </button>
                    </form>
                  )}
                </div>
              </BlurScaleReveal>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
