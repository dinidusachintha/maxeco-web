'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
} from '@/components/MotionPrimitives';
import { COMPANY_INFO } from '@/data/company';
import { PRODUCTS } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

const FIELD_CLASS =
  'w-full px-4 py-3 bg-[#0D0D0D] border border-white/12 text-base sm:text-sm text-white placeholder:text-[#666666] focus:outline-none focus:border-[#FFD600] focus:bg-[#111111] transition-colors';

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

  const heroSectionRef = useRef<HTMLElement>(null);
  const heroBgRef = useRef<HTMLImageElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialProduct) {
      setFormState((prev) => ({
        ...prev,
        productInterest: initialProduct,
      }));
    }
  }, [initialProduct]);

  // Unified Cross-Device GSAP Scroll-Shifting Animations (Synced with Homepage)
  useEffect(() => {
    const hero = heroSectionRef.current;
    if (!hero) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: '(min-width: 1024px)',
        tablet: '(min-width: 768px) and (max-width: 1023px)',
        mobile: '(max-width: 767px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { mobile, tablet, reduceMotion } = context.conditions ?? {};
        if (reduceMotion) return;

        gsap.from('.contact-hero-line', {
          yPercent: 100,
          rotateX: mobile ? -16 : tablet ? -22 : -28,
          transformPerspective: 1200,
          opacity: 0,
          transformOrigin: '50% 100%',
          duration: mobile ? 0.8 : 0.98,
          stagger: 0.09,
          ease: 'power4.out',
          clearProps: 'transform',
        });

        gsap.from('.contact-hero-meta', {
          y: 20,
          opacity: 0,
          duration: 0.72,
          delay: 0.24,
          stagger: 0.07,
          ease: 'power3.out',
        });

        const heroTl = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        if (heroBgRef.current) {
          heroTl.to(
            heroBgRef.current,
            {
              scale: mobile ? 1.12 : tablet ? 1.16 : 1.22,
              yPercent: mobile ? 6 : 10,
              ease: 'none',
            },
            0
          );
        }

        if (heroContentRef.current) {
          heroTl.to(
            heroContentRef.current,
            {
              yPercent: mobile ? -14 : -22,
              opacity: 0.15,
              ease: 'none',
            },
            0
          );
        }

        if (deckRef.current) {
          gsap.fromTo(
            deckRef.current,
            {
              transformPerspective: 1200,
              y: mobile ? 26 : 42,
              rotateX: mobile ? 3 : 5,
            },
            {
              transformPerspective: 1200,
              y: 0,
              rotateX: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: deckRef.current,
                start: 'top 95%',
                end: mobile ? 'top 62%' : 'top 52%',
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      }
    );

    return () => mm.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageTransition>
      {/* Cinematic Deep Black Contact Hero (Synced with Home Theme) */}
      <section
        ref={heroSectionRef}
        className="relative min-h-[58svh] sm:min-h-[64svh] pt-28 sm:pt-36 lg:pt-40 pb-24 sm:pb-32 bg-[#080808] text-white overflow-hidden flex items-center"
      >
        <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
          <img
            ref={heroBgRef}
            src="/images/contact-landmark-bg.jpg"
            alt=""
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-center brightness-[0.5] contrast-[1.06] will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/82 via-[#080808]/45 to-[#080808]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/86 via-[#080808]/40 to-transparent" />
          <div
            className="pointer-events-none absolute -top-20 right-[8%] w-[320px] sm:w-[480px] h-[320px] sm:h-[480px] rounded-full blur-[110px] opacity-25"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 214, 0, 0.42) 0%, rgba(255, 107, 0, 0.25) 45%, transparent 72%)',
            }}
          />
        </div>

        <div
          ref={heroContentRef}
          className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-14 will-change-transform"
        >
          <div className="max-w-3xl space-y-4 sm:space-y-6">
            <div className="contact-hero-meta inline-flex items-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#FFD600]">
              <span>START A CONVERSATION</span>
            </div>

            <h1 className="font-monument uppercase text-fluid-contact text-white break-words">
              <span className="block overflow-hidden">
                <span className="contact-hero-line block">BUILD YOUR</span>
              </span>
              <span className="block overflow-hidden">
                <span className="contact-hero-line block bg-gradient-to-r from-[#FFD600] via-[#FF9E00] to-[#FF6B00] bg-clip-text text-transparent">
                  NEXT LANDMARK.
                </span>
              </span>
            </h1>

            <p className="contact-hero-meta text-sm sm:text-base lg:text-lg text-[#C2C2C2] leading-relaxed max-w-2xl font-light">
              Reach out to {COMPANY_INFO.legalName} for product quotations, technical
              consultations, distributor partnerships, or custom mineral supply across
              construction, animal feed, and industrial sectors.
            </p>
          </div>
        </div>
      </section>

      {/* Overlapping Obsidian Architectural Concierge & Inquiry Form */}
      <section className="relative z-20 pb-16 sm:pb-24 lg:pb-28 bg-[#080808] text-white border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
          <div
            ref={deckRef}
            className="relative -mt-14 overflow-hidden bg-[#151515] border border-white/12 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.92)] grid grid-cols-1 lg:grid-cols-12 will-change-transform"
          >
            {/* Top Yellow-to-Orange Architectural Hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] z-20"
              style={{
                background: 'linear-gradient(90deg, #FFD600, #FF6B00 60%, transparent)',
              }}
            />

            {/* Left Charcoal Direct Channels Panel */}
            <div className="lg:col-span-5 bg-[#111111] text-white p-6 sm:p-10 lg:border-r border-white/10 flex flex-col justify-between gap-10">
              <div className="space-y-7">
                <div>
                  <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#FFD600]">
                    DIRECT CHANNELS
                  </p>
                  <h2 className="text-2xl font-normal text-white mt-1.5 tracking-tight">
                    Connect with our advisors
                  </h2>
                </div>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 bg-[#080808] border border-white/12 text-[#FFD600] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#787878]">
                        Head Office &amp; Plant
                      </p>
                      <p className="text-sm font-medium text-white mt-0.5">
                        {COMPANY_INFO.contact.addressLine1}
                      </p>
                      <p className="text-sm text-[#A5A5A5]">
                        {COMPANY_INFO.contact.addressLine2}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 bg-[#080808] border border-white/12 text-[#FF6B00] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#787878]">
                        Phone &amp; Sales Hotline
                      </p>
                      <a
                        href={`tel:${COMPANY_INFO.contact.phone.replace(/\s+/g, '')}`}
                        className="block text-sm font-medium text-white hover:text-[#FFD600] transition-colors mt-0.5"
                      >
                        {COMPANY_INFO.contact.phone}
                      </a>
                      {COMPANY_INFO.contact.hotline &&
                        COMPANY_INFO.contact.hotline !== COMPANY_INFO.contact.phone && (
                          <p className="text-sm text-[#A5A5A5]">
                            Hotline: {COMPANY_INFO.contact.hotline}
                          </p>
                        )}
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 bg-[#080808] border border-white/12 text-[#FFD600] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#787878]">
                        Email
                      </p>
                      <a
                        href={`mailto:${COMPANY_INFO.contact.email}`}
                        className="block text-sm font-medium text-white hover:text-[#FFD600] transition-colors mt-0.5 break-all"
                      >
                        {COMPANY_INFO.contact.email}
                      </a>
                      {COMPANY_INFO.contact.salesEmail &&
                        COMPANY_INFO.contact.salesEmail !== COMPANY_INFO.contact.email && (
                          <p className="text-sm text-[#A5A5A5]">
                            Sales: {COMPANY_INFO.contact.salesEmail}
                          </p>
                        )}
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 bg-[#080808] border border-white/12 text-[#FF6B00] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#787878]">
                        Business Hours
                      </p>
                      <p className="text-sm text-white/85 mt-0.5 font-light">
                        {COMPANY_INFO.contact.workingHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 bg-[#080808] border border-white/10 border-l-2 border-l-[#FFD600] space-y-2.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FFD600]">
                  Collaboration Promise
                </p>
                <p className="font-editorial italic text-xl sm:text-2xl text-white">
                  &ldquo;{COMPANY_INFO.tagline}&rdquo;
                </p>
                <p className="text-xs sm:text-sm text-[#A5A5A5] leading-relaxed font-light">
                  Prompt technical consultations, commercial project tenders, and reliable
                  industrial mineral supply tailored to your requirements.
                </p>
              </div>
            </div>

            {/* Right Interactive Inquiry Form */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 bg-[#151515]">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
                  className="py-16 text-center space-y-5"
                >
                  <div className="w-16 h-16 bg-[#FFD600]/12 border border-[#FFD600]/40 text-[#FFD600] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-normal text-white">
                    Thank you, {formState.name || 'valued partner'}!
                  </h3>
                  <p className="text-sm sm:text-base text-[#A5A5A5] max-w-md mx-auto leading-relaxed font-light">
                    Your inquiry regarding{' '}
                    <span className="font-medium text-[#FFD600]">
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
                    className="min-h-[42px] px-6 py-2.5 bg-[#FFD600] hover:bg-[#FF6B00] text-[#080808] hover:text-white text-xs sm:text-sm font-semibold transition-colors glow-yellow-btn cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#FF6B00]">
                      PROJECT &amp; SUPPLY INQUIRY
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-normal text-white mt-1.5 tracking-tight">
                      Send us a message
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-xs font-mono uppercase tracking-[0.12em] text-[#A5A5A5]">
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
                      <label htmlFor="contact-company" className="text-xs font-mono uppercase tracking-[0.12em] text-[#A5A5A5]">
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
                      <label htmlFor="contact-email" className="text-xs font-mono uppercase tracking-[0.12em] text-[#A5A5A5]">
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
                      <label htmlFor="contact-phone" className="text-xs font-mono uppercase tracking-[0.12em] text-[#A5A5A5]">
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
                      <label htmlFor="contact-sector" className="text-xs font-mono uppercase tracking-[0.12em] text-[#A5A5A5]">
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
                        <option className="bg-[#151515] text-white">Building &amp; Construction</option>
                        <option className="bg-[#151515] text-white">Architecture &amp; Interior Design</option>
                        <option className="bg-[#151515] text-white">Animal Feed &amp; Agriculture</option>
                        <option className="bg-[#151515] text-white">Industrial &amp; Mineral Manufacturing</option>
                        <option className="bg-[#151515] text-white">Dealership &amp; Distribution</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-product" className="text-xs font-mono uppercase tracking-[0.12em] text-[#A5A5A5]">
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
                            <option className="bg-[#151515] text-white" value={initialProduct}>
                              {initialProduct}
                            </option>
                          )}
                        <option className="bg-[#151515] text-white" value="General Product Inquiry">
                          General Product Inquiry
                        </option>
                        {PRODUCTS.map((p) => (
                          <option className="bg-[#151515] text-white" key={p.id} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                        <option
                          className="bg-[#151515] text-white"
                          value="Bulk Mineral Supply (Dolomite / Calcite / Feldspar / Clay)"
                        >
                          Bulk Mineral Supply (Dolomite / Calcite / Feldspar / Clay)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-xs font-mono uppercase tracking-[0.12em] text-[#A5A5A5]">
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
                    className="min-h-[42px] sm:min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-2.5 sm:px-8 sm:py-3.5 bg-[#FFD600] hover:bg-[#FF6B00] active:scale-[0.98] text-[#080808] hover:text-white text-xs sm:text-sm font-semibold transition-colors glow-yellow-btn cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span>Submit Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
