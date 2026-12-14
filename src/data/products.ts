export type ProductCategory =
  | 'Plasters & Finishes'
  | 'Tile & Titanium Systems'
  | 'Waterproofing'
  | 'Industrial Minerals';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  code: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  tagline: string;
  description: string;
  image: string;
  featured?: boolean;
  isEcoCertified?: boolean;
  benefits: string[];
  applications: string[];
  specs: ProductSpec[];
  brochureId?: string;
}

export const PRODUCT_CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Plasters & Finishes',
  'Tile & Titanium Systems',
  'Waterproofing',
  'Industrial Minerals',
];

/**
 * ============================================================================
 * EDITABLE PRODUCT CATALOGUE
 * Add your real SKUs, pack weights, coverage figures, and product images here.
 * Every change automatically updates the Home carousel and Products page.
 * ============================================================================
 */
export const PRODUCTS: ProductItem[] = [
  {
    id: 'ready-mix-wall-plaster',
    code: 'MX-PL01',
    name: 'Ready-Mix High-Strength Wall Plaster',
    shortName: 'Wall Plaster',
    category: 'Plasters & Finishes',
    tagline: 'Effortless application & flawless architectural wall density',
    description:
      'Designed to streamline your construction process, our ready-mix high-strength wall plaster ensures effortless application and a flawless finish—saving both time and on-site labor costs while delivering superior bond strength and crack resistance.',
    image: '/images/prod-plaster.jpg',
    featured: true,
    isEcoCertified: true,
    benefits: [
      'Streamlined ready-mix consistency reduces labor time and material waste',
      'High compressive strength and minimal shrinkage cracking',
      'Superior adhesion to concrete blocks, brickwork, and RCC surfaces',
      'Eco-engineered mineral aggregate gradation for uniform breathability',
    ],
    applications: [
      'Interior & exterior masonry walls',
      'Residential villas & high-rise apartments',
      'Commercial & institutional developments',
    ],
    specs: [
      { label: 'Form', value: 'Pre-blended Dry Mortar' },
      { label: 'Recommended Thickness', value: '10 – 15 mm (Customizable)' },
      { label: 'Packaging', value: '25 kg / 40 kg Eco Bags' },
      { label: 'Application', value: 'Manual Trowel / Spray Machine' },
    ],
    brochureId: 'tds-wall-plaster',
  },
  {
    id: 'skim-coat',
    code: 'MX-SC02',
    name: 'Architectural Skim Coat',
    shortName: 'Skim Coat',
    category: 'Plasters & Finishes',
    tagline: 'Velvet-smooth gallery finish for residential & commercial walls',
    description:
      'Achieve a polished and effortlessly smooth surface with Maxeco high-quality Skim Coat. Formulated with ultra-fine natural mineral fillers and polymer modifiers to create a pristine paint-ready canvas for both residential and commercial projects.',
    image: '/images/prod-skimcoat.jpg',
    featured: true,
    isEcoCertified: true,
    benefits: [
      'Delivers a silky, pinhole-free luxury finish ready for topcoat painting',
      'Reduces paint consumption due to uniform surface absorption',
      'Excellent workability and extended open time for clean troweling',
      'Low-VOC, breathable natural mineral composition',
    ],
    applications: [
      'Plastered concrete walls & ceilings',
      'Precast concrete panels & gypsum boards',
      'Luxury residences, hotels & office interiors',
    ],
    specs: [
      { label: 'Finish Texture', value: 'Ultra-Fine Satin Smooth' },
      { label: 'Layer Thickness', value: '1 – 3 mm per coat' },
      { label: 'Packaging', value: '20 kg Moisture-Shield Bag' },
      { label: 'Use Environment', value: 'Interior & Exterior Grades' },
    ],
    brochureId: 'tds-skim-coat',
  },
  {
    id: 'tile-mortar',
    code: 'MX-TM03',
    name: 'High-Bond Tile Mortar',
    shortName: 'Tile Mortar',
    category: 'Tile & Titanium Systems',
    tagline: 'Reliable structural adhesion for ceramic, porcelain & stone tiles',
    description:
      'Trust our high-bond tile mortar to provide a strong, non-slip, and reliable bond for your tiles—ensuring long-term structural longevity and elevating the overall precision and aesthetics of every tiled space.',
    image: '/images/prod-tilemortar.jpg',
    featured: true,
    isEcoCertified: true,
    benefits: [
      'High tensile adhesion prevents hollow spots and tile debonding',
      'Non-sag formulation ideal for vertical walls and large-format slabs',
      'Consistent bed depth improves alignment and joint aesthetics',
      'Suitable for wet zones, bathrooms, kitchens, and high-traffic floors',
    ],
    applications: [
      'Large-format porcelain & vitrified tiles',
      'Natural marble, travertine & granite stonework',
      'Interior floors, bathroom walls & exterior facades',
    ],
    specs: [
      { label: 'Bond Class', value: 'Polymer-Modified High Bond' },
      { label: 'Open Time', value: 'Extended Working Window' },
      { label: 'Packaging', value: '25 kg Heavy-Duty Bag' },
      { label: 'Substrates', value: 'Screed, Plaster, Concrete' },
    ],
    brochureId: 'tds-tile-mortar',
  },
  {
    id: 'titanium-cement',
    code: 'MX-TC04',
    name: 'Titanium Cement Products',
    shortName: 'Titanium Cement',
    category: 'Tile & Titanium Systems',
    tagline: 'Seamless monolithic luster with extraordinary durability',
    description:
      'We take pride in our cutting-edge titanium cement products, renowned for their exceptional mechanical strength, abrasion durability, refined architectural sheen, and superior resistance to environmental wear.',
    image: '/images/prod-titanium.jpg',
    featured: true,
    isEcoCertified: true,
    benefits: [
      'Seamless architectural finish with rich mineral depth and modern appeal',
      'Exceptional resistance to heavy foot traffic, UV, and humidity',
      'Customizable tonal palette suited to contemporary luxury architecture',
      'Easy maintenance with long-lasting sealed surface protection',
    ],
    applications: [
      'Seamless living & lobby floors',
      'Sculptural staircases & feature walls',
      'Boutique hospitality, retail & modern bathrooms',
    ],
    specs: [
      { label: 'Finish Style', value: 'Matte / Satin / Burnished Sheen' },
      { label: 'Abrasion Rating', value: 'Heavy Architectural Duty' },
      { label: 'Packaging', value: 'Complete System Kits' },
      { label: 'Weather Resistance', value: 'High Environmental Shield' },
    ],
    brochureId: 'tds-titanium-cement',
  },
  {
    id: 'waterproofing-products',
    code: 'MX-WP05',
    name: 'Waterproofing Products',
    shortName: 'Waterproofing',
    category: 'Waterproofing',
    tagline: 'Comprehensive moisture barrier protecting structural integrity',
    description:
      'Protect your constructions from water ingress, dampness, and structural corrosion with our reliable and efficient waterproofing solutions—engineered to safeguard longevity and preserve pristine architectural finishes.',
    image: '/images/prod-waterproofing.jpg',
    featured: true,
    isEcoCertified: true,
    benefits: [
      'Forms a flexible, seamless barrier against hydrostatic water pressure',
      'Prevents efflorescence, mold growth, and concrete reinforcement decay',
      'UV-stable and weather-resilient options for exposed roofs and balconies',
      'Eco-safe, low-odor water-based & cementitious barrier systems',
    ],
    applications: [
      'Rooftop terraces, balconies & podium decks',
      'Bathrooms, wet areas & swimming pools',
      'Water retaining tanks, basements & foundations',
    ],
    specs: [
      { label: 'Chemistry', value: 'Flexible Cementitious / Acrylic' },
      { label: 'Crack Bridging', value: 'Elastomeric Protection' },
      { label: 'Packaging', value: '2-Component Kits & Pails' },
      { label: 'Curing', value: 'Rapid Protective Membrane' },
    ],
    brochureId: 'tds-waterproofing',
  },
  {
    id: 'dolomite-mineral',
    code: 'MX-MN01',
    name: 'High-Purity Dolomite',
    shortName: 'Dolomite',
    category: 'Industrial Minerals',
    tagline: 'Sustainably processed calcium-magnesium carbonate mineral',
    description:
      'Responsibly extracted and finely milled dolomite engineered to exacting purity standards. Widely valued across construction coatings, agricultural soil conditioning, animal feed nutrition, glass, and industrial manufacturing.',
    image: '/images/prod-minerals.jpg',
    featured: true,
    isEcoCertified: true,
    benefits: [
      'High brightness and controlled chemical balance of CaCO3 and MgCO3',
      'Precision micronized particle grading to client mesh specifications',
      'Environmentally responsible mining and dust-controlled milling',
      'Available in bagged and bulk commercial supply',
    ],
    applications: [
      'Paints, architectural coatings & putty fillers',
      'Animal feed & agricultural mineral blends',
      'Glass, ceramics & steel fluxing industries',
    ],
    specs: [
      { label: 'Mineral Type', value: 'Natural Dolomite (CaMg(CO3)2)' },
      { label: 'Mesh Sizes', value: 'Custom 100 – 1200 Mesh' },
      { label: 'Supply Format', value: '25 kg / 50 kg / Jumbo Bags' },
      { label: 'Quality Control', value: 'Lab-Certified Purity Batches' },
    ],
    brochureId: 'tds-minerals',
  },
  {
    id: 'calcite-mineral',
    code: 'MX-MN02',
    name: 'Refined Natural Calcite',
    shortName: 'Calcite',
    category: 'Industrial Minerals',
    tagline: 'Ultra-white crystalline calcium carbonate for precision applications',
    description:
      'High-whiteness crystalline calcite processed for maximum optical brightness and uniform dispersion. Ideal for architectural coatings, polymer compounds, skim coats, and clean-grade animal feed formulations.',
    image: '/images/hero-minerals.jpg',
    isEcoCertified: true,
    benefits: [
      'Superior whiteness index for architectural coatings and plasters',
      'Low oil absorption and stable pH neutrality',
      'Strict trace-element screening for feed and industrial sectors',
    ],
    applications: [
      'Decorative coatings, primers & wall putties',
      'Animal feed calcium supplementation',
      'Plastics, rubber & paper manufacturing',
    ],
    specs: [
      { label: 'Mineral Type', value: 'Crystalline Calcite (CaCO3)' },
      { label: 'Whiteness', value: 'High-Brightness Architectural Grade' },
      { label: 'Supply Format', value: '25 kg / 50 kg / Bulk Bags' },
      { label: 'Grading', value: 'Fine Powder & Granular' },
    ],
    brochureId: 'tds-minerals',
  },
  {
    id: 'feldspar-clay-minerals',
    code: 'MX-MN03',
    name: 'Industrial Feldspar & Processed Clay',
    shortName: 'Feldspar & Clay',
    category: 'Industrial Minerals',
    tagline: 'Precision mineral raw materials for ceramics, coatings & construction',
    description:
      'Carefully selected potash/soda feldspar and refined natural clay mined and processed with minimal ecological footprint. Engineered for consistent firing behavior, structural strength, and superior industrial versatility.',
    image: '/images/prod-minerals.jpg',
    isEcoCertified: true,
    benefits: [
      'Consistent alumina and alkali profiles for ceramic and glass bodies',
      'Clean-processed clay offering high plasticity and binding performance',
      'Reliable year-round supply backed by strict mineral quality assurance',
    ],
    applications: [
      'Porcelain tiles, sanitaryware & ceramic glazes',
      'Specialty construction mortars & refractories',
      'Industrial filler & mineral processing sectors',
    ],
    specs: [
      { label: 'Mineral Line', value: 'Feldspar & Refined Industrial Clay' },
      { label: 'Form', value: 'Lumps, Chips & Milled Powder' },
      { label: 'Supply Format', value: 'Bagged / 1 MT Jumbo Bags' },
      { label: 'Origin', value: 'Sustainably Sourced & Processed' },
    ],
    brochureId: 'tds-minerals',
  },
];
