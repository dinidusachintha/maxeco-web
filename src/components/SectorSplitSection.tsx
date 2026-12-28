'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ApertureImageReveal } from '@/components/MotionPrimitives';

/** Fine-line architectural ink elevation sketch: Modern Residential Villa */
const ResidentialElevationSketch: React.FC = () => (
  <svg
    viewBox="0 0 640 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="w-full h-auto select-none pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.025] origin-left"
  >
    <defs>
      <pattern
        id="res-roof-hatch"
        width="6"
        height="10"
        patternUnits="userSpaceOnUse"
      >
        <line x1="0" y1="0" x2="0" y2="10" stroke="#060A08" strokeWidth="0.8" strokeOpacity="0.65" />
      </pattern>
      <pattern
        id="res-glass-shade"
        width="8"
        height="8"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(35)"
      >
        <line x1="0" y1="0" x2="0" y2="8" stroke="#060A08" strokeWidth="0.65" strokeOpacity="0.28" />
      </pattern>
    </defs>

    {/* Ground Datum & Subtle Landscape Horizon */}
    <line x1="0" y1="196" x2="590" y2="196" stroke="#060A08" strokeWidth="1.35" strokeOpacity="0.8" />
    <line x1="0" y1="201" x2="550" y2="201" stroke="#060A08" strokeWidth="0.6" strokeOpacity="0.4" />
    <path
      d="M526 196 Q532 187 539 196 M535 196 Q542 184 550 196 M548 196 Q554 190 560 196"
      stroke="#060A08"
      strokeWidth="0.9"
      strokeOpacity="0.55"
    />

    {/* Architectural Chimney / Flue */}
    <rect x="134" y="34" width="16" height="46" fill="#060A08" fillOpacity="0.18" stroke="#060A08" strokeWidth="1.3" />
    <line x1="131" y1="34" x2="153" y2="34" stroke="#060A08" strokeWidth="1.6" />
    <line x1="138" y1="34" x2="138" y2="80" stroke="#060A08" strokeWidth="0.6" strokeOpacity="0.55" />
    <line x1="146" y1="34" x2="146" y2="80" stroke="#060A08" strokeWidth="0.6" strokeOpacity="0.55" />

    {/* Main Pitched Modernist Roof */}
    <polygon
      points="0,78 398,78 528,118 0,118"
      fill="url(#res-roof-hatch)"
      stroke="#060A08"
      strokeWidth="1.5"
    />
    {/* Roof Ridge & Eaves Fascia */}
    <line x1="0" y1="78" x2="398" y2="78" stroke="#060A08" strokeWidth="1.8" />
    <rect x="0" y="118" width="530" height="7" fill="#060A08" fillOpacity="0.32" stroke="#060A08" strokeWidth="1.3" />
    {/* Deep Under-Eave Shadow Band */}
    <rect x="0" y="125" width="514" height="6" fill="#060A08" fillOpacity="0.22" />

    {/* Building Main Elevation Frame */}
    <rect x="0" y="125" width="504" height="71" fill="#060A08" fillOpacity="0.06" stroke="#060A08" strokeWidth="1.35" />

    {/* Left Terrace Rail & Porch */}
    <rect x="0" y="160" width="52" height="36" fill="none" stroke="#060A08" strokeWidth="1" strokeOpacity="0.7" />
    <line x1="12" y1="160" x2="12" y2="196" stroke="#060A08" strokeWidth="0.7" strokeOpacity="0.6" />
    <line x1="24" y1="160" x2="24" y2="196" stroke="#060A08" strokeWidth="0.7" strokeOpacity="0.6" />
    <line x1="36" y1="160" x2="36" y2="196" stroke="#060A08" strokeWidth="0.7" strokeOpacity="0.6" />

    {/* Structural Columns */}
    <rect x="52" y="125" width="6" height="71" fill="#060A08" fillOpacity="0.45" stroke="#060A08" strokeWidth="1" />
    <rect x="272" y="125" width="7" height="71" fill="#060A08" fillOpacity="0.45" stroke="#060A08" strokeWidth="1" />
    <rect x="316" y="125" width="6" height="71" fill="#060A08" fillOpacity="0.45" stroke="#060A08" strokeWidth="1" />
    <rect x="498" y="125" width="6" height="71" fill="#060A08" fillOpacity="0.45" stroke="#060A08" strokeWidth="1" />

    {/* Wide Living Room Floor-to-Ceiling Sliding Glass Bays */}
    <rect x="64" y="131" width="202" height="61" fill="url(#res-glass-shade)" stroke="#060A08" strokeWidth="1.2" />
    {/* Mullions */}
    <line x1="114" y1="131" x2="114" y2="192" stroke="#060A08" strokeWidth="1.1" />
    <line x1="165" y1="131" x2="165" y2="192" stroke="#060A08" strokeWidth="1.1" />
    <line x1="216" y1="131" x2="216" y2="192" stroke="#060A08" strokeWidth="1.1" />
    {/* Subtle Interior Architectural Silhouettes (Sofa & Table) */}
    <rect x="82" y="176" width="54" height="12" fill="#060A08" fillOpacity="0.22" stroke="#060A08" strokeWidth="0.7" />
    <rect x="148" y="182" width="26" height="6" fill="#060A08" fillOpacity="0.2" stroke="#060A08" strokeWidth="0.7" />
    <line x1="194" y1="160" x2="194" y2="188" stroke="#060A08" strokeWidth="0.7" strokeOpacity="0.5" />

    {/* Timber Cladding Feature Pier */}
    <rect x="279" y="125" width="37" height="71" fill="#060A08" fillOpacity="0.14" stroke="#060A08" strokeWidth="1" />
    {[285, 291, 297, 303, 309].map((x) => (
      <line key={x} x1={x} y1="125" x2={x} y2="196" stroke="#060A08" strokeWidth="0.65" strokeOpacity="0.55" />
    ))}

    {/* Right Master Suite Glass Pavilion with Diagonal Sunlight Shadow */}
    <rect x="328" y="131" width="164" height="61" fill="url(#res-glass-shade)" stroke="#060A08" strokeWidth="1.2" />
    <polygon points="412,131 492,131 492,192 456,192" fill="#060A08" fillOpacity="0.26" />
    <line x1="369" y1="131" x2="369" y2="192" stroke="#060A08" strokeWidth="1.1" />
    <line x1="410" y1="131" x2="410" y2="192" stroke="#060A08" strokeWidth="1.1" />
    <line x1="451" y1="131" x2="451" y2="192" stroke="#060A08" strokeWidth="1.1" />

    {/* Plinth Step Line */}
    <line x1="0" y1="192" x2="508" y2="192" stroke="#060A08" strokeWidth="1.1" />
  </svg>
);

/** Fine-line architectural ink elevation sketch: Modern Commercial Building */
const CommercialElevationSketch: React.FC = () => (
  <svg
    viewBox="0 0 640 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="w-full h-auto select-none pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.025] origin-right"
  >
    <defs>
      <pattern
        id="com-facade-hatch"
        width="5"
        height="5"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <line x1="0" y1="0" x2="0" y2="5" stroke="#050809" strokeWidth="0.55" strokeOpacity="0.22" />
      </pattern>
      <pattern
        id="com-glass-vert"
        width="6"
        height="12"
        patternUnits="userSpaceOnUse"
      >
        <line x1="0" y1="0" x2="0" y2="12" stroke="#050809" strokeWidth="0.6" strokeOpacity="0.28" />
      </pattern>
    </defs>

    {/* Ground Horizon Line */}
    <line x1="48" y1="196" x2="640" y2="196" stroke="#050809" strokeWidth="1.4" strokeOpacity="0.85" />
    <line x1="78" y1="201" x2="640" y2="201" stroke="#050809" strokeWidth="0.6" strokeOpacity="0.4" />

    {/* Minimalist Courtyard Foliage */}
    <path
      d="M116 196 Q122 184 129 196 M125 196 Q133 179 142 196 M138 196 Q146 186 154 196"
      stroke="#050809"
      strokeWidth="0.9"
      strokeOpacity="0.6"
    />
    <path
      d="M178 196 Q184 188 190 196 M187 196 Q192 185 198 196"
      stroke="#050809"
      strokeWidth="0.8"
      strokeOpacity="0.5"
    />

    {/* Left Commercial Wing — Clean Cantilevered Parapet Volume */}
    <rect x="148" y="88" width="320" height="108" fill="#050809" fillOpacity="0.06" stroke="#050809" strokeWidth="1.45" />
    {/* Parapet Coping Detail */}
    <line x1="146" y1="88" x2="470" y2="88" stroke="#050809" strokeWidth="2" />
    <line x1="148" y1="95" x2="468" y2="95" stroke="#050809" strokeWidth="0.7" strokeOpacity="0.55" />

    {/* Continuous Recessed Curtain-Wall Glazing */}
    <rect x="212" y="128" width="256" height="68" fill="url(#com-glass-vert)" stroke="#050809" strokeWidth="1.25" />
    {/* Deep Shadow on Right Half of Wing */}
    <rect x="372" y="128" width="96" height="68" fill="url(#com-facade-hatch)" />
    <rect x="372" y="128" width="96" height="68" fill="#050809" fillOpacity="0.16" />

    {/* Structural Mullions across Commercial Facade */}
    {[244, 276, 308, 340, 372, 404, 436].map((x) => (
      <line key={x} x1={x} y1="128" x2={x} y2="196" stroke="#050809" strokeWidth="1.1" />
    ))}
    {/* Subtle Transom & Interior Slab Line */}
    <line x1="212" y1="138" x2="468" y2="138" stroke="#050809" strokeWidth="0.75" strokeOpacity="0.6" />
    <line x1="212" y1="184" x2="468" y2="184" stroke="#050809" strokeWidth="0.6" strokeOpacity="0.45" />

    {/* Right Tall Entry Pavilion Volume (Stepped Higher, Bleeds Right) */}
    <rect x="468" y="72" width="172" height="124" fill="#050809" fillOpacity="0.1" stroke="#050809" strokeWidth="1.5" />
    {/* Bold Architectural Roof Fascia */}
    <line x1="466" y1="72" x2="640" y2="72" stroke="#050809" strokeWidth="2.1" />
    <rect x="468" y="72" width="172" height="10" fill="#050809" fillOpacity="0.18" stroke="#050809" strokeWidth="0.9" />

    {/* Recessed Double-Height Commercial Lobby Entrance */}
    <rect x="506" y="102" width="134" height="94" fill="#050809" fillOpacity="0.22" stroke="#050809" strokeWidth="1.35" />
    {/* Deep Perspective Recess Wall */}
    <polygon points="506,102 528,114 528,196 506,196" fill="#050809" fillOpacity="0.34" stroke="#050809" strokeWidth="1" />
    {/* Lobby Glazing & Revolving/Double Entry Doors */}
    <rect x="528" y="114" width="112" height="82" fill="url(#com-glass-vert)" stroke="#050809" strokeWidth="1.1" />
    <line x1="566" y1="114" x2="566" y2="196" stroke="#050809" strokeWidth="1.1" />
    <line x1="604" y1="114" x2="604" y2="196" stroke="#050809" strokeWidth="1.1" />
    <line x1="528" y1="138" x2="640" y2="138" stroke="#050809" strokeWidth="0.9" />
  </svg>
);

export const SectorSplitSection: React.FC = () => {
  return (
    <section
      id="sectors"
      aria-label="Residential and Commercial Surface Solutions"
      className="bg-[#0B0F14] text-white border-t border-white/10 py-6 sm:py-10 lg:py-12 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {/* Card 1: Residential */}
          <ApertureImageReveal delay={0.04}>
            <Link
              href="/products?category=Tile%20Adhesives"
              className="group relative flex flex-col justify-between min-h-[360px] sm:min-h-[430px] lg:min-h-[470px] overflow-hidden border border-white/10 transition-colors duration-300 hover:border-[#22C55E]/45"
              style={{
                background:
                  'radial-gradient(115% 95% at 88% 12%, #195332 0%, #103220 42%, #101715 100%)',
              }}
            >
              {/* Subtle Architectural Vignette Depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D0B]/70 via-transparent to-transparent"
              />

              {/* Top Title */}
              <div className="relative z-10 px-6 sm:px-8 lg:px-10 pt-6 sm:pt-8 lg:pt-9">
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-normal tracking-[-0.02em] text-white">
                  Residential
                </h2>
              </div>

              {/* Center Architectural Elevation Ink Sketch */}
              <div className="relative z-10 w-full pr-6 sm:pr-10 my-2">
                <ResidentialElevationSketch />
              </div>

              {/* Bottom Caption + Signature Square Emerald Arrow */}
              <div className="relative z-10 px-6 sm:px-8 lg:px-10 pb-6 sm:pb-8 lg:pb-9 flex items-end justify-between gap-6">
                <p className="text-xs sm:text-[13.5px] text-white/75 leading-relaxed max-w-[270px] font-light">
                  Bespoke homes and luxury villas finished with precision tile
                  adhesives and smooth skim coats.
                </p>

                <span className="w-9 h-9 shrink-0 border border-[#22C55E]/80 group-hover:bg-[#22C55E] text-[#22C55E] group-hover:text-[#040E1A] flex items-center justify-center transition-colors duration-250">
                  <ArrowRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </ApertureImageReveal>

          {/* Card 2: Commercial */}
          <ApertureImageReveal delay={0.14}>
            <Link
              href="/products?category=Plasters%20%26%20Finishes"
              className="group relative flex flex-col justify-between min-h-[360px] sm:min-h-[430px] lg:min-h-[470px] overflow-hidden border border-white/10 transition-colors duration-300 hover:border-[#22C55E]/45"
              style={{
                background:
                  'radial-gradient(120% 100% at 18% 12%, #243033 0%, #1B2427 48%, #12181B 100%)',
              }}
            >
              {/* Subtle Architectural Vignette Depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090D10]/70 via-transparent to-transparent"
              />

              {/* Top Title */}
              <div className="relative z-10 px-6 sm:px-8 lg:px-10 pt-6 sm:pt-8 lg:pt-9">
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-normal tracking-[-0.02em] text-white">
                  Commercial
                </h2>
              </div>

              {/* Center Architectural Elevation Ink Sketch */}
              <div className="relative z-10 w-full pl-6 sm:pl-10 my-2">
                <CommercialElevationSketch />
              </div>

              {/* Bottom Caption + Signature Square Emerald Arrow */}
              <div className="relative z-10 px-6 sm:px-8 lg:px-10 pb-6 sm:pb-8 lg:pb-9 flex items-end justify-between gap-6">
                <p className="text-xs sm:text-[13.5px] text-white/75 leading-relaxed max-w-[280px] font-light">
                  High-performance commercial spaces delivered on schedule and
                  built to last.
                </p>

                <span className="w-9 h-9 shrink-0 border border-[#22C55E]/80 group-hover:bg-[#22C55E] text-[#22C55E] group-hover:text-[#040E1A] flex items-center justify-center transition-colors duration-250">
                  <ArrowRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </ApertureImageReveal>
        </div>
      </div>
    </section>
  );
};
