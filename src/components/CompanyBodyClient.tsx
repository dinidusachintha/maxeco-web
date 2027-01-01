'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Cpu,
  Eye,
  Globe,
  Headphones,
  Layers,
  MapPin,
  MessageSquare,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import { Tilt3DCard } from '@/components/cinematic/Tilt3DCard';

gsap.registerPlugin(ScrollTrigger);

const WORKFLOW_STEPS = [
  {
    step: '01',
    icon: MessageSquare,
    title: 'Listen',
    description:
      'We learn about your business, your customers and what you want to achieve.',
  },
  {
    step: '02',
    icon: Compass,
    title: 'Plan',
    description:
      'We suggest a clear strategy with realistic timelines and costs.',
  },
  {
    step: '03',
    icon: Sparkles,
    title: 'Create',
    description:
      'We design and build your website, videos, ads or campaign, with your feedback along the way.',
  },
  {
    step: '04',
    icon: TrendingUp,
    title: 'Improve',
    description:
      'We track results and make adjustments to get better performance.',
  },
];

const CLIENT_SEGMENTS = [
  {
    id: 'startups',
    subtitle: 'LAUNCHING NEW IDEAS',
    title: 'Startups',
    description:
      'Launching a new idea? We shape your digital presence from day one with modern websites, high-impact videos, and focused launch campaigns tailored to your budget.',
    highlights: [
      'Website & Digital Launch',
      'Promotional Videos & Ads',
      'Goal & Budget-Aligned Strategy',
    ],
  },
  {
    id: 'smbs',
    subtitle: 'GROWING CUSTOMER REACH',
    title: 'Small & Medium Businesses',
    description:
      'Make your online first impression count before customers ever visit. We keep your website, social media, and advertisements looking and sounding consistent everywhere.',
    highlights: [
      'All-in-One Digital Presence',
      'Social Media & Ad Campaigns',
      'Consistent Brand Identity',
    ],
  },
  {
    id: 'established',
    subtitle: 'REFRESHING EXISTING BRANDS',
    title: 'Established Companies',
    description:
      'Refreshing an established brand? We pair smart AI production with human creativity to modernize your web platforms, video content, and marketing performance.',
    highlights: [
      'Modern Brand & Web Refresh',
      'AI-Accelerated Content Creation',
      'Performance Tracking & Support',
    ],
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: Layers,
    title: 'All-in-one service',
    description: 'One team for web, video, ads and marketing.',
  },
  {
    icon: Cpu,
    title: 'Smart use of AI',
    description:
      'Faster production and cost-effective content, guided by human creativity.',
  },
  {
    icon: Users,
    title: 'Client-focused',
    description:
      'Clear communication and solutions made for your business.',
  },
  {
    icon: Headphones,
    title: 'Ongoing support',
    description: 'We stay with you after your project goes live.',
  },
];

export const CompanyBodyClient: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const hqFrameRef = useRef<HTMLDivElement>(null);
  const hqImgRef = useRef<HTMLImageElement>(null);
  const whyBandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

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

        // 1. About AI Desk — Opposing Split Text Reveal
        const xShift = mobile ? 22 : tablet ? 32 : 42;
        gsap.from(root.querySelectorAll('.company-story-reveal'), {
          x: -xShift,
          opacity: 0,
          duration: mobile ? 0.75 : 0.9,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: root.querySelector('.company-who-section'),
            start: 'top 80%',
            once: true,
          },
        });

        // 2. Scrubbed Expanding Clip-Path Mask + 3D Perspective on HQ Visual
        if (hqFrameRef.current) {
          gsap.fromTo(
            hqFrameRef.current,
            {
              clipPath: mobile ? 'inset(10% 5% 10% 5%)' : 'inset(14% 8% 14% 8%)',
              transformPerspective: 1200,
              rotateY: mobile ? -3 : tablet ? -5 : -7,
              rotateX: mobile ? 2 : 4,
              scale: mobile ? 0.96 : 0.93,
            },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              transformPerspective: 1200,
              rotateY: 0,
              rotateX: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: hqFrameRef.current,
                start: 'top 90%',
                end: mobile ? 'center 62%' : 'center center',
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        if (hqImgRef.current && hqFrameRef.current) {
          gsap.fromTo(
            hqImgRef.current,
            { scale: mobile ? 1.12 : 1.18, yPercent: -5 },
            {
              scale: 1.01,
              yPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: hqFrameRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // 3. How We Work Cards — Scrubbed 3D Unfold Across All Devices
        root.querySelectorAll<HTMLElement>('.company-process-card').forEach((card) => {
          gsap.fromTo(
            card,
            {
              transformPerspective: 1200,
              y: mobile ? 24 : 38,
              rotateX: mobile ? 5 : tablet ? 7 : 10,
              scale: mobile ? 0.97 : 0.94,
              opacity: 0.45,
            },
            {
              transformPerspective: 1200,
              y: 0,
              rotateX: 0,
              scale: 1,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                end: mobile ? 'top 62%' : 'top 56%',
                scrub: 0.7,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        // 4. Who We Serve Cards — Staggered 3D Perspective Rise
        gsap.from(root.querySelectorAll('.company-sector-card'), {
          y: mobile ? 28 : 42,
          rotateX: mobile ? 5 : 9,
          transformPerspective: 1200,
          opacity: 0,
          duration: mobile ? 0.75 : 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: root.querySelector('.company-sectors-grid'),
            start: 'top 84%',
            once: true,
          },
        });

        // 5. Why Choose AI Desk & CTA Band — Scrubbed Clip-Path & Scale Reveal
        if (whyBandRef.current) {
          gsap.fromTo(
            whyBandRef.current,
            {
              clipPath: mobile ? 'inset(8% 3% 8% 3%)' : 'inset(12% 5% 12% 5%)',
              transformPerspective: 1200,
              rotateX: mobile ? 3 : 6,
              scale: mobile ? 0.97 : 0.95,
            },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              transformPerspective: 1200,
              rotateX: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: whyBandRef.current,
                start: 'top 92%',
                end: mobile ? 'center 68%' : 'center 58%',
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      },
      containerRef
    );

    return () => mm.revert();
  }, []);

  return (
    <div ref={containerRef}>
      {/* SECTION 1: About AI Desk + Vision & Mission (Deep Black #080808) */}
      <section className="company-who-section relative py-16 sm:py-24 lg:py-32 bg-[#080808] text-white border-t border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 left-[-8%] w-[260px] md:w-[440px] h-[260px] md:h-[440px] rounded-full blur-[95px] md:blur-[140px] opacity-18 z-0"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 107, 0, 0.45) 0%, rgba(255, 214, 0, 0.2) 48%, transparent 72%)',
          }}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Editorial Narrative */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-6">
              <div className="company-story-reveal space-y-3">
                <div className="inline-flex items-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#FFD600]">
                  <span>ABOUT AI DESK</span>
                </div>
                <h2 className="text-fluid-section font-normal text-white">
                  Technology &amp; creativity{' '}
                  <span className="bg-gradient-to-r from-[#FFD600] to-[#FF6B00] bg-clip-text text-transparent">
                    under one roof.
                  </span>
                </h2>
              </div>

              <p className="company-story-reveal text-[14.5px] sm:text-base text-white/90 leading-relaxed font-light">
                AI Desk (Private) Limited is a digital solutions company based in
                Athurugiriya, Sri Lanka. We bring technology and creativity together to
                help businesses build a strong online presence, reach more customers and
                grow with confidence.
              </p>

              <p className="company-story-reveal text-sm sm:text-[15px] text-[#A5A5A5] leading-relaxed font-light">
                Today, customers often discover a business online before they ever visit
                it. We help you make that first impression count. From your website to
                your videos, advertisements and social media, we handle your digital
                needs under one roof, so your brand looks and sounds consistent
                everywhere.
              </p>

              {/* Who We Serve Highlight Callout */}
              <div className="company-story-reveal p-5 sm:p-6 bg-[#151515] border border-white/10 border-l-2 border-l-[#FFD600] space-y-2">
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFD600]">
                  WHO WE SERVE
                </span>
                <p className="text-sm sm:text-[15px] text-white/85 leading-relaxed font-light">
                  We work with startups, small and medium businesses, and established
                  companies. Whether you are launching a new idea or refreshing an
                  existing brand, we shape our services around your goals and budget.
                </p>
              </div>
            </div>

            {/* Right Sticky Headquarters Showcase + Vision & Mission */}
            <div className="lg:col-span-6 space-y-5 lg:sticky lg:top-28">
              <div
                ref={hqFrameRef}
                className="relative overflow-hidden border border-white/12 bg-[#151515] shadow-[0_28px_80px_-24px_rgba(0,0,0,0.92)] will-change-transform"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    ref={hqImgRef}
                    src="/images/aidesk-headquarters.jpg"
                    alt="AI Desk (Private) Limited Office Reception — Athurugiriya, Sri Lanka"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center will-change-transform"
                  />
                </div>
                <div className="px-4 sm:px-5 py-3.5 bg-[#080808]/92 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFD600]">
                    HEAD OFFICE
                  </span>
                  <span className="text-xs text-[#A5A5A5]">
                    AI Desk (Private) Limited · Athurugiriya, Sri Lanka
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Tilt3DCard maxTilt={3.5} className="h-full">
                  <div className="h-full p-5 sm:p-6 bg-[#151515] border border-white/10 hover:border-[#FFD600]/45 transition-colors">
                    <div className="w-10 h-10 bg-white/[0.05] border border-white/12 text-[#FFD600] flex items-center justify-center mb-4">
                      <Eye className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-medium text-white mb-2">
                      Our Vision
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A5A5A5] leading-relaxed font-light">
                      To be a trusted digital partner for businesses in Sri Lanka and
                      beyond, making modern technology simple and accessible.
                    </p>
                  </div>
                </Tilt3DCard>

                <Tilt3DCard maxTilt={3.5} className="h-full">
                  <div
                    className="h-full p-5 sm:p-6 border border-white/10 hover:border-[#FF6B00]/50 transition-colors"
                    style={{
                      background:
                        'radial-gradient(120% 100% at 90% 10%, rgba(255, 107, 0, 0.16) 0%, #151515 65%)',
                    }}
                  >
                    <div className="w-10 h-10 bg-[#FF6B00]/12 border border-[#FF6B00]/35 text-[#FF6B00] flex items-center justify-center mb-4">
                      <Target className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-medium text-white mb-2">
                      Our Mission
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A5A5A5] leading-relaxed font-light">
                      To deliver creative, affordable and results-focused digital
                      solutions that help our clients succeed.
                    </p>
                  </div>
                </Tilt3DCard>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: How We Work (4-Stage Process on Charcoal #0D0D0D) */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#0D0D0D] text-white border-t border-white/10 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
          <div className="max-w-2xl space-y-3 mb-10 sm:mb-14">
            <div className="inline-flex items-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#FFD600]">
              <span>HOW WE WORK</span>
            </div>
            <h2 className="text-fluid-section font-normal text-white">
              A clear path from{' '}
              <span className="text-[#FFD600]">idea to performance.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORKFLOW_STEPS.map((item, idx) => {
              const Icon = item.icon;
              const isYellow = idx % 2 === 0;
              const accentHex = isYellow ? '#FFD600' : '#FF6B00';
              return (
                <div key={item.step} className="company-process-card h-full will-change-transform">
                  <Tilt3DCard maxTilt={4} className="h-full">
                    <div className="relative h-full p-6 sm:p-7 bg-[#151515] border border-white/10 hover:border-[#FFD600]/55 transition-colors flex flex-col justify-between overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                        style={{
                          background: `linear-gradient(90deg, ${accentHex}, transparent 75%)`,
                        }}
                      />
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <div
                            className="w-11 h-11 flex items-center justify-center"
                            style={{
                              backgroundColor: isYellow
                                ? 'rgba(255, 214, 0, 0.12)'
                                : 'rgba(255, 107, 0, 0.12)',
                              border: `1px solid ${
                                isYellow
                                  ? 'rgba(255, 214, 0, 0.35)'
                                  : 'rgba(255, 107, 0, 0.35)'
                              }`,
                              color: accentHex,
                            }}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <span
                            className="font-mono text-[11px] tracking-[0.18em]"
                            style={{ color: accentHex }}
                          >
                            STEP {item.step}
                          </span>
                        </div>
                        <h3 className="text-lg font-medium text-white mb-2.5">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#A5A5A5] leading-relaxed font-light">
                          {item.description}
                        </p>
                      </div>
                      <div className="mt-7 h-[2px] w-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#FFD600] to-[#FF6B00]"
                          style={{ width: `${(idx + 1) * 25}%` }}
                        />
                      </div>
                    </div>
                  </Tilt3DCard>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3 & 4: Who We Serve + Why Choose AI Desk (Deep Black #080808) */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#080808] text-white border-t border-white/10 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 space-y-16 sm:space-y-20">
          {/* Who We Serve — 3 Tailored Business Stages */}
          <div>
            <div className="max-w-2xl space-y-3 mb-10 sm:mb-12">
              <div className="inline-flex items-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#FFD600]">
                <span>WHO WE SERVE</span>
              </div>
              <h2 className="text-fluid-section font-normal text-white">
                Shaped around your{' '}
                <span className="bg-gradient-to-r from-[#FFD600] to-[#FF6B00] bg-clip-text text-transparent">
                  goals &amp; budget.
                </span>
              </h2>
            </div>

            <div className="company-sectors-grid grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
              {CLIENT_SEGMENTS.map((segment, idx) => (
                <div
                  key={segment.id}
                  className="company-sector-card h-full will-change-transform"
                >
                  <Tilt3DCard maxTilt={3.5} className="h-full">
                    <div className="h-full p-6 sm:p-8 bg-[#151515] border border-white/10 hover:border-[#FFD600]/55 transition-colors flex flex-col justify-between">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF6B00] mb-2.5">
                          {segment.subtitle}
                        </p>
                        <h3 className="text-xl sm:text-2xl font-normal text-white mb-3 tracking-tight">
                          {segment.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#A5A5A5] leading-relaxed font-light mb-6">
                          {segment.description}
                        </p>
                      </div>
                      <ul className="space-y-2.5 pt-5 border-t border-white/10">
                        {segment.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-center gap-2.5 text-xs sm:text-sm text-white/85 font-light"
                          >
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 ${
                                idx % 2 === 0 ? 'text-[#FFD600]' : 'text-[#FF6B00]'
                              }`}
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Tilt3DCard>
                </div>
              ))}
            </div>
          </div>

          {/* Why Choose AI Desk + Closing CTA Band */}
          <div
            ref={whyBandRef}
            className="relative p-6 sm:p-12 lg:p-14 bg-[#151515] border border-white/12 overflow-hidden will-change-transform"
            style={{
              background:
                'radial-gradient(65% 110% at 96% 8%, rgba(255, 107, 0, 0.14) 0%, rgba(21, 21, 21, 0.96) 62%, #151515 100%)',
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
              style={{
                background: 'linear-gradient(90deg, #FFD600, #FF6B00 60%, transparent)',
              }}
            />

            <div className="space-y-2.5 mb-8 sm:mb-10">
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#FFD600] block">
                WHY CHOOSE AI DESK
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-white">
                Built to help your business{' '}
                <span className="text-[#FFD600]">grow with confidence.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {WHY_CHOOSE_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                const isYellow = idx % 2 === 0;
                return (
                  <div key={item.title} className="space-y-3">
                    <div
                      className={`w-10 h-10 bg-[#080808] border border-white/12 flex items-center justify-center ${
                        isYellow ? 'text-[#FFD600]' : 'text-[#FF6B00]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-medium text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A5A5A5] leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Closing Banner: Let's build your digital future together */}
            <div className="mt-8 sm:mt-10 pt-7 sm:pt-8 border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-2.5">
                <p className="text-lg sm:text-2xl font-normal text-white tracking-tight">
                  Let&apos;s build your digital future together.
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#A5A5A5]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#FF6B00] shrink-0" />
                    <span>Athurugiriya, Sri Lanka</span>
                  </span>
                  <a
                    href="https://www.aidesk.lk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#FFD600] hover:text-[#FF6B00] transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5 shrink-0" />
                    <span>www.aidesk.lk</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <Link
                  href="/contact"
                  className="min-h-[40px] sm:min-h-[46px] inline-flex items-center justify-center gap-2.5 sm:gap-3 px-4 py-2 sm:px-6 sm:py-3 bg-[#FFD600] hover:bg-[#FF6B00] active:scale-[0.98] text-[#080808] hover:text-white text-xs sm:text-sm font-semibold transition-all duration-250 glow-yellow-btn group"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/products"
                  className="min-h-[40px] sm:min-h-[46px] inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-3 bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 text-white text-xs sm:text-sm font-medium transition-colors"
                >
                  <span>View Products</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFD600]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
