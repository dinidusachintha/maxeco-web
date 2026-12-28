export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  accentWord: string;
  subheadline: string;
  image: string;
  ctaLabel: string;
  ctaTo: string;
  secondaryLabel: string;
  secondaryTo: string;
  metricValue: string;
  metricLabel: string;
}

export interface CoreValue {
  number: string;
  title: string;
  description: string;
}

export interface SectorItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

/**
 * EDITABLE COMPANY CONFIGURATION
 * Update your real office address, phone numbers, email, and social links here.
 */
export const COMPANY_INFO = {
  brandName: 'Maxeco',
  legalName: 'Maxeco Minerals and Coatings Pvt Ltd',
  tagline: 'Luxurious ecological building solutions',
  logoPath: '/images/company-logo.png',
  shortAbout:
    'At Maxeco Minerals and Coatings, we understand the significance of exceptional finishing solutions in the building construction industry. Our mission is to offer you economical, ecological, and luxurious options that cater to your specific needs.',
  technologyParagraph:
    'With the aid of the latest technology and a dedicated team of experts, we ensure that our products are at the forefront of the market, promising superior performance and lasting results.',
  mineralsParagraph:
    'In addition to our coatings and construction solutions, we specialize in the production of high-quality minerals, including dolomite, calcite, feldspar, and clay. Our commitment to quality and sustainability extends throughout our mining and manufacturing processes, ensuring that our minerals meet the highest industry standards while minimizing environmental impact.',
  partnershipParagraph:
    'At Maxeco Minerals and Coatings Pvt Ltd, we strive to be a partner you can trust, delivering products and services that surpass expectations. Our passion for innovation, customer satisfaction, and ecological responsibility sets us apart as a leader in the industry. Whether you are involved in construction, animal feed, or mineral-related sectors, we look forward to collaborating with you and providing tailored solutions to meet your unique requirements.',
  contact: {
    phone: '+94 11 200 0000',
    hotline: '+94 77 000 0000',
    email: 'info@maxecominerals.com',
    salesEmail: 'sales@maxecominerals.com',
    addressLine1: 'Maxeco Minerals and Coatings Pvt Ltd',
    addressLine2: 'Industrial Estate & Head Office (Update Your Real Address)',
    workingHours: 'Monday – Saturday, 8:30 AM – 5:30 PM',
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'architectural-solutions',
    eyebrow: 'Maxeco Minerals & Coatings Pvt Ltd',
    headline: 'Luxurious Ecological',
    accentWord: 'Building Solutions',
    subheadline:
      'Economical, sustainable, and high-performance architectural plasters, coatings, and mineral formulations engineered for lasting beauty.',
    image: '/images/hero-architecture.jpg',
    ctaLabel: 'Explore Products',
    ctaTo: '/products',
    secondaryLabel: 'Our Company',
    secondaryTo: '/company',
    metricValue: '100%',
    metricLabel: 'Eco-Conscious Formulations',
  },
  {
    id: 'interior-mastery',
    eyebrow: 'Architectural Finishes',
    headline: 'Velvet-Smooth Walls &',
    accentWord: 'Titanium Strength',
    subheadline:
      'From effortless ready-mix wall plasters and gallery-grade skim coats to cutting-edge titanium cement and waterproofing systems.',
    image: '/images/hero-interior.jpg',
    ctaLabel: 'View Finishes',
    ctaTo: '/products',
    secondaryLabel: 'Download Brochures',
    secondaryTo: '/brochures',
    metricValue: '5+',
    metricLabel: 'Core Coating Systems',
  },
  {
    id: 'pure-minerals',
    eyebrow: 'Sustainable Extraction & Processing',
    headline: 'High-Purity Natural',
    accentWord: 'Industrial Minerals',
    subheadline:
      'Precision-processed dolomite, calcite, feldspar, and clay crafted for construction, animal nutrition, and specialized mineral industries.',
    image: '/images/hero-minerals.jpg',
    ctaLabel: 'Mineral Division',
    ctaTo: '/products?category=Industrial%20Minerals',
    secondaryLabel: 'Partner With Us',
    secondaryTo: '/contact',
    metricValue: '4',
    metricLabel: 'Signature Raw Minerals',
  },
];

export const CORE_PILLARS: CoreValue[] = [
  {
    number: '01',
    title: 'Economical Efficiency',
    description:
      'Engineered ready-mix formulations designed to streamline application, reduce on-site wastage, and save valuable construction time and labor costs.',
  },
  {
    number: '02',
    title: 'Ecological Responsibility',
    description:
      'Low-impact mining and clean manufacturing standards that safeguard ecosystems while producing safer, breathable architectural surfaces.',
  },
  {
    number: '03',
    title: 'Luxurious Aesthetics',
    description:
      'Refined surface density, velvety smoothness, and timeless architectural luster crafted to elevate residential, commercial, and hospitality spaces.',
  },
  {
    number: '04',
    title: 'Technological Precision',
    description:
      'Backed by modern laboratory testing and a dedicated team of materials experts ensuring consistent batch purity and enduring structural performance.',
  },
];

export const INDUSTRIES_SERVED: SectorItem[] = [
  {
    id: 'construction',
    title: 'Building & Architecture',
    subtitle: 'Residential, Commercial & Hospitality',
    description:
      'End-to-end finishing systems from substrate leveling plaster and silky skim coats to high-bond tile adhesives, titanium cement, and waterproofing.',
    highlights: ['Luxury Villas & Apartments', 'Commercial Developments', 'Architectural Restoration'],
  },
  {
    id: 'animal-feed',
    title: 'Animal Nutrition & Feed',
    subtitle: 'High-Purity Calcium & Mineral Supplements',
    description:
      'Strict-grade dolomite and calcite mineral powders processed with tight chemical consistency to support balanced animal feed formulations.',
    highlights: ['Controlled Particle Mesh', 'Consistent Mineral Purity', 'Hygienic Bulk Packaging'],
  },
  {
    id: 'industrial',
    title: 'Industrial & Mineral Sectors',
    subtitle: 'Ceramics, Coatings, Glass & Agriculture',
    description:
      'Reliable domestic and export-grade supply of feldspar, clay, calcite, and dolomite tailored to industrial manufacturing specifications.',
    highlights: ['Custom Sieve Grading', 'Reliable Bulk Logistics', 'Quality-Verified Batches'],
  },
];

export const KEY_METRICS = [
  { value: 5, suffix: '+', label: 'Architectural Coating Lines' },
  { value: 4, suffix: '', label: 'High-Purity Natural Minerals' },
  { value: 100, suffix: '%', label: 'Batch Quality Inspected' },
  { value: 3, suffix: '', label: 'Core Industrial Sectors' },
];
