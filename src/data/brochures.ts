export type BrochureCategory =
  | 'Company Profile'
  | 'Product Catalogues'
  | 'Technical Data Sheets'
  | 'Mineral Specifications';

export interface BrochureItem {
  id: string;
  title: string;
  category: BrochureCategory;
  code: string;
  edition: string;
  pages: string;
  fileSize: string;
  summary: string;
  highlights: string[];
  /**
   * Place your real PDF in `public/brochures/<filename>.pdf` and set `pdfUrl`
   * (e.g. '/brochures/maxeco-company-profile.pdf'). When empty, the site offers
   * a sleek printable specification preview sheet automatically.
   */
  pdfUrl?: string;
}

export const BROCHURE_CATEGORIES: ('All' | BrochureCategory)[] = [
  'All',
  'Company Profile',
  'Product Catalogues',
  'Technical Data Sheets',
  'Mineral Specifications',
];

export const BROCHURES: BrochureItem[] = [
  {
    id: 'company-profile',
    title: 'Maxeco Corporate & Architectural Profile',
    category: 'Company Profile',
    code: 'DOC-CORP-01',
    edition: '2026 Edition',
    pages: '16 Pages',
    fileSize: '4.2 MB PDF',
    summary:
      'Complete overview of Maxeco Minerals and Coatings Pvt Ltd—our ecological mission, advanced manufacturing capabilities, mining sustainability standards, and sector partnerships.',
    highlights: [
      'Company mission, vision & sustainability charter',
      'Overview of all 5 architectural coating lines & 4 mineral divisions',
      'Quality assurance workflow & client support channels',
    ],
  },
  {
    id: 'master-coatings-catalogue',
    title: 'Architectural Coatings & Finishing Solutions Catalogue',
    category: 'Product Catalogues',
    code: 'CAT-COAT-02',
    edition: '2026 Edition',
    pages: '24 Pages',
    fileSize: '6.8 MB PDF',
    summary:
      'Visual specifier guide covering Ready-Mix High-Strength Wall Plaster, Skim Coat, High-Bond Tile Mortar, Titanium Cement Products, and Waterproofing Systems.',
    highlights: [
      'System selection matrix by substrate and environment',
      'Coverage estimates, curing schedules & finish swatches',
      'Architectural project inspiration & specification clauses',
    ],
  },
  {
    id: 'tds-wall-plaster',
    title: 'Ready-Mix High-Strength Wall Plaster — TDS',
    category: 'Technical Data Sheets',
    code: 'TDS-MX-PL01',
    edition: 'Rev 2.1',
    pages: '4 Pages',
    fileSize: '1.1 MB PDF',
    summary:
      'Detailed technical specification sheet covering water mixing ratios, compressive strength, surface preparation, application thickness, and curing guidelines.',
    highlights: [
      'Substrate preparation & priming checklist',
      'Mixing ratio, pot life & coverage per bag',
      'Storage, shelf life & safety handling notes',
    ],
  },
  {
    id: 'tds-skim-coat',
    title: 'Architectural Skim Coat — Technical Guide',
    category: 'Technical Data Sheets',
    code: 'TDS-MX-SC02',
    edition: 'Rev 2.0',
    pages: '4 Pages',
    fileSize: '980 KB PDF',
    summary:
      'Application guide for achieving ultra-smooth residential and commercial wall surfaces using Maxeco interior and exterior skim coat grades.',
    highlights: [
      'Multi-coat troweling & sanding recommendations',
      'Paint compatibility & primer readiness timing',
      'Coverage calculator for smooth vs. textured walls',
    ],
  },
  {
    id: 'tds-tile-mortar',
    title: 'High-Bond Tile Mortar — Spec Sheet',
    category: 'Technical Data Sheets',
    code: 'TDS-MX-TM03',
    edition: 'Rev 1.9',
    pages: '4 Pages',
    fileSize: '1.2 MB PDF',
    summary:
      'Technical parameters for installing ceramic, porcelain, vitrified, and natural stone tiles across interior floors, wet rooms, and exterior elevations.',
    highlights: [
      'Notched trowel size selection by tile format',
      'Open time, adjustability & grouting wait period',
      'Adhesion performance on concrete & plaster substrates',
    ],
  },
  {
    id: 'tds-titanium-cement',
    title: 'Titanium Cement Systems — Finishes & Care',
    category: 'Technical Data Sheets',
    code: 'TDS-MX-TC04',
    edition: 'Rev 2.3',
    pages: '8 Pages',
    fileSize: '3.4 MB PDF',
    summary:
      'Architectural specifier guide for Maxeco cutting-edge Titanium Cement floors, stairs, and feature walls, including protective sealers and maintenance.',
    highlights: [
      'Layer build-up & burnishing techniques',
      'Environmental & abrasion resistance benchmarks',
      'Sealing, cleaning & long-term care schedule',
    ],
  },
  {
    id: 'tds-waterproofing',
    title: 'Waterproofing Solutions — Protection Manual',
    category: 'Technical Data Sheets',
    code: 'TDS-MX-WP05',
    edition: 'Rev 2.0',
    pages: '6 Pages',
    fileSize: '2.1 MB PDF',
    summary:
      'Comprehensive technical manual for safeguarding rooftops, bathrooms, balconies, water tanks, and foundations against moisture ingress.',
    highlights: [
      'Positive & negative side waterproofing detailing',
      'Corner filleting, joint reinforcement & flood-test checklist',
      'Consumption rates & overcoat compatibility',
    ],
  },
  {
    id: 'tds-minerals',
    title: 'Industrial Minerals Portfolio (Dolomite, Calcite, Feldspar & Clay)',
    category: 'Mineral Specifications',
    code: 'MIN-SPEC-04',
    edition: '2026 Edition',
    pages: '12 Pages',
    fileSize: '2.9 MB PDF',
    summary:
      'Chemical purity ranges, sieve mesh availability, sustainable mining overview, and bulk supply packaging for construction, animal feed, and industrial partners.',
    highlights: [
      'Typical chemical analysis & whiteness indices',
      'Available micronized mesh sizes & lump grades',
      'Bulk logistics, animal feed compliance & custom milling',
    ],
  },
];
