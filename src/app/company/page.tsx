import type { Metadata } from 'next';
import Link from 'next/link';
import {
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
    'Learn about Maxeco Minerals and Coatings Pvt Ltd — our ecological mission, responsible mining, laboratory quality standards, and industry partnerships.',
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
      {/* Executive Midnight Navy Hero */}
      <section className="pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 bg-[#07172B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <LandingCurtainReveal className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono uppercase tracking-[0.18em] text-[#4ADE80]">
                <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
                <span>Our Company</span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.06]">
                Crafting{' '}
                <span className="font-editorial italic text-[#4ADE80]">
                  economical, ecological &amp; luxurious
                </span>{' '}
                building solutions
              </h1>
              <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
                {COMPANY_INFO.legalName} bridges modern construction chemistry with
                responsibly processed natural minerals—trusted by architects, builders,
                and industrial partners.
              </p>
            </LandingCurtainReveal>

            {/* Quick Executive Stat Badges */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              {KEY_METRICS.map((m) => (
                <div
                  key={m.label}
                  className="p-4 rounded-2xl glass-card-dark"
                >
                  <p className="text-2xl sm:text-3xl font-light text-[#4ADE80]">
                    {m.value}
                    {m.suffix}
                  </p>
                  <p className="text-[11px] text-white/70 mt-1">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Story & Sticky Facility Studio */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-6">
              <BlurScaleReveal>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#16A34A] mb-2">
                  Who We Are
                </p>
                <h2 className="text-2xl sm:text-4xl font-light text-[#07172B]">
                  A partner built on{' '}
                  <span className="font-editorial italic text-[#16A34A]">
                    innovation &amp; trust
                  </span>
                </h2>
              </BlurScaleReveal>

              <BlurScaleReveal delay={0.08}>
                <p className="text-[15.5px] text-[#07172B] leading-relaxed">
                  {COMPANY_INFO.shortAbout}
                </p>
              </BlurScaleReveal>

              <BlurScaleReveal delay={0.14}>
                <p className="text-[15.5px] text-[#475569] leading-relaxed">
                  {COMPANY_INFO.technologyParagraph}
                </p>
              </BlurScaleReveal>

              <BlurScaleReveal delay={0.18}>
                <p className="text-[15.5px] text-[#475569] leading-relaxed">
                  {COMPANY_INFO.mineralsParagraph}
                </p>
              </BlurScaleReveal>

              <HorizonSlideReveal from="left" delay={0.22}>
                <p className="text-[15.5px] text-[#07172B] leading-relaxed p-6 rounded-2xl bg-[#F4F7FA] border-l-4 border-l-[#16A34A]">
                  {COMPANY_INFO.partnershipParagraph}
                </p>
              </HorizonSlideReveal>
            </div>

            <div className="lg:col-span-6 space-y-6 lg:sticky lg:top-28">
              <ApertureImageReveal>
                <ParallaxImage
                  src="/images/company-facility.jpg"
                  alt="Maxeco Quality & Formulation Laboratory"
                  className="rounded-3xl aspect-[4/3] border border-[#E2E8F0] shadow-lg"
                />
              </ApertureImageReveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ElasticPopReveal delay={0.1}>
                  <div className="h-full p-6 rounded-2xl bg-[#F4F7FA] border border-[#E2E8F0]">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#E2E8F0] text-[#16A34A] flex items-center justify-center mb-4">
                      <Compass className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-medium text-[#07172B] mb-1.5">
                      Our Mission
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      Deliver economical, ecological, and luxurious finishing and mineral
                      solutions tailored to every client requirement.
                    </p>
                  </div>
                </ElasticPopReveal>

                <ElasticPopReveal delay={0.18}>
                  <div className="h-full p-6 rounded-2xl bg-[#07172B] text-white">
                    <div className="w-10 h-10 rounded-xl bg-white/10 text-[#4ADE80] flex items-center justify-center mb-4">
                      <Leaf className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-medium text-white mb-1.5">
                      Ecological Pledge
                    </h3>
                    <p className="text-sm text-white/75 leading-relaxed">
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

      {/* 4-Stage Process Rail on Deep Midnight Navy */}
      <section className="py-16 sm:py-24 bg-[#07172B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <HorizonSlideReveal from="left" className="max-w-2xl space-y-3 mb-12 sm:mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#4ADE80]">
              From Earth to Architecture
            </p>
            <h2 className="text-3xl sm:text-4xl font-light">
              Disciplined quality across{' '}
              <span className="font-editorial italic text-[#4ADE80]">
                every stage
              </span>
            </h2>
          </HorizonSlideReveal>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <TiltCardReveal key={item.step} delay={idx * 0.09} className="h-full">
                  <div className="h-full p-7 rounded-3xl glass-card-dark hover:border-[#4ADE80] transition-colors flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-11 h-11 rounded-2xl bg-[#16A34A] text-white flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-xs text-[#4ADE80]">
                          STEP {item.step}
                        </span>
                      </div>
                      <h3 className="text-lg font-medium text-white mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-white/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-6 h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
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

      {/* Industries & Values on Cool Alabaster */}
      <section className="py-16 sm:py-24 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-14 sm:space-y-20">
          <div>
            <HorizonSlideReveal from="left" className="max-w-2xl space-y-3 mb-10 sm:mb-12">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#16A34A]">
                Sectors We Empower
              </p>
              <h2 className="text-3xl sm:text-4xl font-light text-[#07172B]">
                Tailored solutions across{' '}
                <span className="font-editorial italic text-[#16A34A]">
                  three core industries
                </span>
              </h2>
            </HorizonSlideReveal>

            <StaggerGroup
              className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7"
              staggerDelay={0.1}
            >
              {INDUSTRIES_SERVED.map((sector) => (
                <DiagonalStaggerItem
                  key={sector.id}
                  className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E2E8F0] hover:border-[#07172B] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-[#16A34A] mb-2">
                      {sector.subtitle}
                    </p>
                    <h3 className="text-2xl font-medium text-[#07172B] mb-3">
                      {sector.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed mb-6">
                      {sector.description}
                    </p>
                  </div>
                  <ul className="space-y-2 pt-5 border-t border-[#E2E8F0]">
                    {sector.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-sm text-[#07172B]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </DiagonalStaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* Core Pillars Compact Banner */}
          <ElasticPopReveal>
            <div className="rounded-3xl p-6 sm:p-12 bg-white border border-[#E2E8F0] shadow-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {CORE_PILLARS.map((pillar) => (
                  <div key={pillar.number} className="space-y-2">
                    <span className="font-mono text-xs text-[#16A34A]">
                      {pillar.number}
                    </span>
                    <h3 className="text-base font-medium text-[#07172B]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-4">
                <p className="text-sm text-[#07172B]">
                  Interested in distributing Maxeco products or sourcing bulk minerals?
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#07172B] hover:bg-[#16A34A] text-white text-sm font-medium transition-colors"
                >
                  <span>Partner With Maxeco</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </ElasticPopReveal>
        </div>
      </section>
    </PageTransition>
  );
}
