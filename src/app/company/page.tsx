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
  PageTransition,
  ParallaxImage,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '@/components/MotionPrimitives';
import {
  COMPANY_INFO,
  CORE_PILLARS,
  INDUSTRIES_SERVED,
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
      {/* Page Hero */}
      <section className="pt-36 sm:pt-40 pb-20 bg-[#F3F0EA] bg-arch-grid border-b border-[#E6E0D6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#6DA323]">
              <span className="w-8 h-[1.5px] bg-[#6DA323]" />
              <span>Our Company</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#1C1B19] leading-[1.08]">
              Crafting{' '}
              <span className="font-editorial italic text-[#6DA323]">
                economical, ecological &amp; luxurious
              </span>{' '}
              building solutions
            </h1>
            <p className="text-base sm:text-lg text-[#56493C] leading-relaxed max-w-2xl">
              {COMPANY_INFO.legalName} bridges modern construction chemistry with
              responsibly processed natural minerals—trusted by architects, builders,
              and industrial partners.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Editorial Story & Studio Image */}
      <section className="py-24 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            <div className="lg:col-span-6 space-y-6">
              <Reveal>
                <h2 className="text-2xl sm:text-3xl font-light text-[#1C1B19]">
                  A partner built on{' '}
                  <span className="font-editorial italic text-[#8B7964]">
                    innovation &amp; trust
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={0.08}>
                <p className="text-[15.5px] text-[#352E27] leading-relaxed">
                  {COMPANY_INFO.shortAbout}
                </p>
              </Reveal>

              <Reveal delay={0.14}>
                <p className="text-[15.5px] text-[#56493C] leading-relaxed">
                  {COMPANY_INFO.technologyParagraph}
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <p className="text-[15.5px] text-[#56493C] leading-relaxed">
                  {COMPANY_INFO.mineralsParagraph}
                </p>
              </Reveal>

              <Reveal delay={0.22}>
                <p className="text-[15.5px] text-[#352E27] leading-relaxed p-6 rounded-2xl bg-[#F3F0EA] border-l-4 border-[#6DA323]">
                  {COMPANY_INFO.partnershipParagraph}
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-6 space-y-6 lg:sticky lg:top-28">
              <Reveal direction="left">
                <ParallaxImage
                  src="/images/company-facility.jpg"
                  alt="Maxeco Quality & Formulation Laboratory"
                  className="rounded-3xl aspect-[4/3] shadow-xl"
                />
              </Reveal>

              <Reveal delay={0.14}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-6 rounded-2xl bg-white border border-[#E6E0D6]">
                    <div className="w-10 h-10 rounded-xl bg-[#E5F2D2] text-[#426616] flex items-center justify-center mb-4">
                      <Compass className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-medium text-[#1C1B19] mb-1.5">
                      Our Mission
                    </h3>
                    <p className="text-sm text-[#56493C] leading-relaxed">
                      Deliver economical, ecological, and luxurious finishing and mineral
                      solutions tailored to every client requirement.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-[#E6E0D6]">
                    <div className="w-10 h-10 rounded-xl bg-[#F3F0EA] text-[#8B7964] flex items-center justify-center mb-4">
                      <Leaf className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-medium text-[#1C1B19] mb-1.5">
                      Ecological Pledge
                    </h3>
                    <p className="text-sm text-[#56493C] leading-relaxed">
                      Minimize environmental impact throughout mining, milling, and
                      coating formulation while upholding top industry standards.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainable Process Workflow */}
      <section className="py-24 bg-[#181A16] text-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl space-y-3 mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8BC04A]">
              From Earth to Architecture
            </p>
            <h2 className="text-3xl sm:text-4xl font-light">
              Disciplined quality across{' '}
              <span className="font-editorial italic text-[#CCE5AA]">
                every stage
              </span>
            </h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem
                  key={item.step}
                  className="p-7 rounded-3xl bg-white/[0.04] border border-white/10 hover:border-[#8BC04A]/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-2xl bg-[#6DA323]/20 text-[#8BC04A] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-[#8B7964]">{item.step}</span>
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#B8B2A6] leading-relaxed">
                    {item.description}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Industries & Values */}
      <section className="py-24 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
          <div>
            <Reveal className="max-w-2xl space-y-3 mb-12">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#6DA323]">
                Sectors We Empower
              </p>
              <h2 className="text-3xl sm:text-4xl font-light text-[#1C1B19]">
                Tailored solutions across{' '}
                <span className="font-editorial italic text-[#8B7964]">
                  three core industries
                </span>
              </h2>
            </Reveal>

            <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-7">
              {INDUSTRIES_SERVED.map((sector) => (
                <StaggerItem
                  key={sector.id}
                  className="p-8 rounded-3xl bg-white border border-[#E6E0D6] flex flex-col justify-between"
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-[#6DA323] mb-2">
                      {sector.subtitle}
                    </p>
                    <h3 className="text-2xl font-medium text-[#1C1B19] mb-3">
                      {sector.title}
                    </h3>
                    <p className="text-sm text-[#56493C] leading-relaxed mb-6">
                      {sector.description}
                    </p>
                  </div>
                  <ul className="space-y-2 pt-5 border-t border-[#E6E0D6]">
                    {sector.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-sm text-[#352E27]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#6DA323] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* Core Pillars Compact Banner */}
          <Reveal>
            <div className="rounded-3xl p-8 sm:p-12 bg-[#F3F0EA] border border-[#E6E0D6]">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {CORE_PILLARS.map((pillar) => (
                  <div key={pillar.number} className="space-y-2">
                    <span className="font-mono text-xs text-[#6DA323]">
                      {pillar.number}
                    </span>
                    <h3 className="text-base font-medium text-[#1C1B19]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#56493C] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-10 pt-8 border-t border-[#D1C7B8]/70 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-[#352E27]">
                  Interested in distributing Maxeco products or sourcing bulk minerals?
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C1B19] hover:bg-[#6DA323] text-white text-sm font-medium transition-colors"
                >
                  <span>Partner With Maxeco</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
