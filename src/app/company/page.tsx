import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  FlaskConical,
  Leaf,
  Mountain,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import {
  ApertureImageReveal,
  BlurScaleReveal,
  DiagonalStaggerItem,
  ElasticPopReveal,
  HorizonSlideReveal,
  LandingCurtainReveal,
  PageTransition,
  ParallaxImage,
  StaggerGroup,
  TiltCardReveal,
} from '@/components/MotionPrimitives';
import {
  COMPANY_INFO,
  CORE_PILLARS,
  INDUSTRIES_SERVED,
  KEY_METRICS,
} from '@/data/company';

export const metadata: Metadata = {
  title: 'Company',
  description:
    'Learn about AI Desk Private Limited & Maxeco Minerals and Coatings Pvt Ltd — our headquarters, ecological mission, responsible mining, laboratory quality standards, and industry partnerships.',
};

const PROCESS_STEPS = [
  {
    step: '01',
    icon: Mountain,
    title: 'Responsible Extraction',
    description:
      'Selective, low-impact sourcing of high-purity dolomite, calcite, feldspar, and clay prioritizing ecological balance and land stewardship.',
  },
  {
    step: '02',
    icon: FlaskConical,
    title: 'Advanced Formulation',
    description:
      'Precision micronizing, polymer enhancement, and dry-mix blending powered by modern technology and experienced materials specialists.',
  },
  {
    step: '03',
    icon: ShieldCheck,
    title: 'Laboratory Verification',
    description:
      'Rigorous consistency checks for compressive strength, whiteness, bond adhesion, and particle gradation on every production batch.',
  },
  {
    step: '04',
    icon: Truck,
    title: 'Tailored Delivery',
    description:
      'Moisture-protected retail bags and commercial bulk supply delivered reliably to construction projects, feed producers, and factories.',
  },
];

export default function CompanyPage() {
  return (
    <PageTransition>
      {/* Monumental Black-Mix Corporate Headquarters Hero */}
      <section className="relative min-h-[82svh] sm:min-h-[88vh] flex flex-col justify-end overflow-hidden bg-[#070A0E] text-white">
        {/* Full-Bleed AI Desk Private Limited Corporate Lobby Backdrop */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/aidesk-headquarters.jpg"
            alt="AI Desk Private Limited Corporate Headquarters Lobby"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-center brightness-[0.72] contrast-[1.06]"
          />
          {/* Balanced Black-Mix Vignettes keeping AIDESK signage crisp and text ultra-legible */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#070A0E]/80 via-[#070A0E]/22 to-[#070A0E]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#070A0E]/82 via-[#070A0E]/30 to-[#070A0E]/35"
          />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 lg:px-14 pt-36 sm:pt-44 pb-12 sm:pb-16">
          <LandingCurtainReveal className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#22C55E]">
              <span>///</span>
              <span>OUR COMPANY · ATHURUGIRIYA, SRI LANKA</span>
            </div>

            <h1 className="text-[36px] sm:text-5xl lg:text-[62px] font-normal tracking-[-0.03em] leading-[1.05] text-white">
              Crafting{' '}
              <span className="text-[#22C55E]">economical, ecological</span>{' '}
              &amp; luxurious building solutions.
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-white/72 leading-relaxed max-w-2xl font-light">
              {COMPANY_INFO.legalName} bridges modern construction chemistry with
              responsibly processed natural minerals—trusted by architects, builders,
              and industrial partners.
            </p>
          </LandingCurtainReveal>
        </div>

        {/* Bottom Dark Hairline Metric Strip */}
        <div className="relative z-10 border-t border-white/10 bg-[#070A0E]/80 backdrop-blur-md">
          <div className="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {KEY_METRICS.map((m, idx) => (
              <div
                key={m.label}
                className="px-5 sm:px-10 py-6 sm:py-8 hover:bg-white/[0.03] transition-colors"
              >
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#22C55E] block mb-1.5">
                  0{idx + 1}
                </span>
                <p className="text-2xl sm:text-3xl font-light text-white tracking-tight">
                  {m.value}
                  {m.suffix}
                </p>
                <p className="text-xs sm:text-sm text-white/55 mt-1">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Story & Headquarters Visual Showcase (Matte Obsidian #0B0F14) */}
      <section className="py-16 sm:py-24 lg:py-28 bg-[#0B0F14] text-white border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-6">
              <BlurScaleReveal>
                <div className="inline-flex items-center gap-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#22C55E] mb-3">
                  <span>///</span>
                  <span>WHO WE ARE</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-normal tracking-[-0.03em] leading-[1.08] text-white">
                  A partner built on{' '}
                  <span className="text-[#22C55E]">innovation &amp; trust.</span>
                </h2>
              </BlurScaleReveal>

              <BlurScaleReveal delay={0.08}>
                <p className="text-[15px] sm:text-base text-white/85 leading-relaxed font-light">
                  {COMPANY_INFO.shortAbout}
                </p>
              </BlurScaleReveal>

              <BlurScaleReveal delay={0.14}>
                <p className="text-[15px] text-white/65 leading-relaxed font-light">
                  {COMPANY_INFO.technologyParagraph}
                </p>
              </BlurScaleReveal>

              <BlurScaleReveal delay={0.18}>
                <p className="text-[15px] text-white/65 leading-relaxed font-light">
                  {COMPANY_INFO.mineralsParagraph}
                </p>
              </BlurScaleReveal>

              <HorizonSlideReveal from="left" delay={0.22}>
                <p className="text-[15px] text-white/82 leading-relaxed font-light p-6 bg-[#10161F] border border-white/10 border-l-2 border-l-[#22C55E]">
                  {COMPANY_INFO.partnershipParagraph}
                </p>
              </HorizonSlideReveal>
            </div>

            <div className="lg:col-span-6 space-y-5 lg:sticky lg:top-28">
              <ApertureImageReveal>
                <div className="relative overflow-hidden border border-white/12 bg-[#080C11]">
                  <ParallaxImage
                    src="/images/aidesk-headquarters.jpg"
                    alt="AI Desk Private Limited Corporate Reception — Athurugiriya"
                    className="aspect-[16/10] w-full"
                  />
                  <div className="px-5 py-3.5 bg-[#070A0E]/90 border-t border-white/10 flex items-center justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#22C55E]">
                      /// HEAD OFFICE
                    </span>
                    <span className="text-xs text-white/75">
                      {COMPANY_INFO.contact.addressLine1} · {COMPANY_INFO.contact.addressLine2}
                    </span>
                  </div>
                </div>
              </ApertureImageReveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ElasticPopReveal delay={0.1}>
                  <div className="h-full p-6 bg-[#10161F] border border-white/10 hover:border-white/20 transition-colors">
                    <div className="w-10 h-10 bg-white/[0.06] border border-white/12 text-[#22C55E] flex items-center justify-center mb-4">
                      <Compass className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-medium text-white mb-2">
                      Our Mission
                    </h3>
                    <p className="text-sm text-white/65 leading-relaxed font-light">
                      Deliver economical, ecological, and luxurious finishing and mineral
                      solutions tailored to every client requirement.
                    </p>
                  </div>
                </ElasticPopReveal>

                <ElasticPopReveal delay={0.18}>
                  <div
                    className="h-full p-6 border border-white/10 hover:border-[#22C55E]/40 transition-colors"
                    style={{
                      background:
                        'radial-gradient(120% 100% at 90% 10%, rgba(22, 163, 74, 0.2) 0%, #0E151D 65%)',
                    }}
                  >
                    <div className="w-10 h-10 bg-[#22C55E]/15 border border-[#22C55E]/35 text-[#22C55E] flex items-center justify-center mb-4">
                      <Leaf className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-medium text-white mb-2">
                      Ecological Pledge
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed font-light">
                      Minimize environmental impact throughout mining, milling, and
                      coating formulation while upholding top industry standards.
                    </p>
                  </div>
                </ElasticPopReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Stage Process Rail on Deep Matte Charcoal-Black (#070A0E) */}
      <section className="py-16 sm:py-24 lg:py-28 bg-[#070A0E] text-white border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
          <HorizonSlideReveal from="left" className="max-w-2xl space-y-3 mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#22C55E]">
              <span>///</span>
              <span>FROM EARTH TO ARCHITECTURE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-normal tracking-[-0.03em] leading-[1.08] text-white">
              Disciplined quality across{' '}
              <span className="text-[#22C55E]">every stage.</span>
            </h2>
          </HorizonSlideReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <TiltCardReveal key={item.step} delay={idx * 0.08} className="h-full">
                  <div className="h-full p-7 bg-[#0E141C] border border-white/10 hover:border-[#22C55E]/55 transition-colors flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-11 h-11 bg-[#22C55E]/12 border border-[#22C55E]/35 text-[#22C55E] flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-[11px] tracking-[0.18em] text-[#22C55E]">
                          STEP {item.step}
                        </span>
                      </div>
                      <h3 className="text-lg font-medium text-white mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-white/65 leading-relaxed font-light">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-7 h-[2px] w-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full bg-[#22C55E]"
                        style={{ width: `${(idx + 1) * 25}%` }}
                      />
                    </div>
                  </div>
                </TiltCardReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries & Core Pillars on Obsidian Black-Mix (#0B0F14) */}
      <section className="py-16 sm:py-24 lg:py-28 bg-[#0B0F14] text-white border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 space-y-16 sm:space-y-20">
          <div>
            <HorizonSlideReveal from="left" className="max-w-2xl space-y-3 mb-10 sm:mb-12">
              <div className="inline-flex items-center gap-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#22C55E]">
                <span>///</span>
                <span>SECTORS WE EMPOWER</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-normal tracking-[-0.03em] leading-[1.08] text-white">
                Tailored solutions across{' '}
                <span className="text-[#22C55E]">three core industries.</span>
              </h2>
            </HorizonSlideReveal>

            <StaggerGroup
              className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6"
              staggerDelay={0.1}
            >
              {INDUSTRIES_SERVED.map((sector) => (
                <DiagonalStaggerItem
                  key={sector.id}
                  className="p-6 sm:p-8 bg-[#0E141C] border border-white/10 hover:border-[#22C55E]/50 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#22C55E] mb-2.5">
                      /// {sector.subtitle}
                    </p>
                    <h3 className="text-2xl font-normal text-white mb-3 tracking-tight">
                      {sector.title}
                    </h3>
                    <p className="text-sm text-white/65 leading-relaxed font-light mb-6">
                      {sector.description}
                    </p>
                  </div>
                  <ul className="space-y-2.5 pt-5 border-t border-white/10">
                    {sector.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2.5 text-sm text-white/82 font-light"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </DiagonalStaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* Core Pillars & Partnership CTA Band */}
          <BlurScaleReveal>
            <div
              className="p-7 sm:p-12 lg:p-14 bg-[#0E141C] border border-white/12"
              style={{
                background:
                  'radial-gradient(65% 110% at 96% 8%, rgba(22, 163, 74, 0.14) 0%, rgba(14, 20, 28, 0.96) 62%, #0E141C 100%)',
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {CORE_PILLARS.map((pillar) => (
                  <div key={pillar.number} className="space-y-2.5">
                    <span className="font-mono text-xs text-[#22C55E] tracking-[0.16em]">
                      {pillar.number}
                    </span>
                    <h3 className="text-base font-medium text-white">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/65 leading-relaxed font-light">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <p className="text-sm sm:text-base text-white/80 font-light">
                  Interested in distributing Maxeco products or sourcing bulk minerals?
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-between gap-6 px-5 py-3 bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 text-white text-sm font-medium transition-all duration-250 group"
                  >
                    <span>Partner With Maxeco</span>
                    <span className="w-7 h-7 border border-[#22C55E]/80 group-hover:bg-[#22C55E] text-[#22C55E] group-hover:text-[#040E1A] flex items-center justify-center transition-colors">
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-transparent hover:bg-white/[0.06] border border-white/12 text-white/80 hover:text-white text-sm font-medium transition-colors"
                  >
                    <span>View Products</span>
                    <ArrowRight className="w-4 h-4 text-[#22C55E]" />
                  </Link>
                </div>
              </div>
            </div>
          </BlurScaleReveal>
        </div>
      </section>
    </PageTransition>
  );
}
