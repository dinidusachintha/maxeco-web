export type ProductCategory =
  | 'Tile Adhesives'
  | 'Plasters & Finishes'
  | 'Titanium Systems'
  | 'Industrial Minerals';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductColorOption {
  name: string;
  hex: string;
}

export interface ProductItem {
  id: string;
  code: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  tagline: string;
  description: string;
  price?: string;
  image: string;
  highlightsImage?: string;
  availableColors?: ProductColorOption[];
  featured?: boolean;
  isEcoCertified?: boolean;
  benefits: string[];
  applications: string[];
  achievableFinishes?: string[];
  applicationMethods?: string;
  specs: ProductSpec[];
  brochureId?: string;
}

export const PRODUCT_CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Tile Adhesives',
  'Plasters & Finishes',
  'Titanium Systems',
  'Industrial Minerals',
];

/**
 * ============================================================================
 * EDITABLE PRODUCT CATALOGUE
 * Add your real products (SKUs, pack weights, coverage figures, and images)
 * to this array. Items added here will automatically appear on the Products
 * page, Contact form selector, and Home carousel (when `featured: true`).
 * ============================================================================
 */
export const PRODUCTS: ProductItem[] = [
  {
    id: 'tilefix-tile-adhesive',
    code: 'MX-TF25',
    name: 'TileFix Tile Adhesive',
    shortName: 'TileFix',
    category: 'Tile Adhesives',
    tagline: 'Polymer-modified premium tile mortar for tiles up to 2ft × 2ft',
    description:
      'Maxeco TileFix tile adhesive is a premium-quality tile adhesive product formulated to lay up all tile types up to 2 feet by 2 feet. Easy, fast, and durable for both interior and exterior tiling.',
    image: '/images/products/tilefix-tile-adhesive.jpg',
    highlightsImage: '/images/products/tilefix-highlights.jpg',
    availableColors: [
      { name: 'Grey', hex: '#8E9296' },
      { name: 'White', hex: '#F4F4F1' },
    ],
    featured: true,
    isEcoCertified: true,
    benefits: [
      'Cement-based and polymer-modified formulation',
      'Recommended for laying all tile types: Porcelain, Ceramic, Terra Cotta, Marble, and Granite',
      'Recommended for tiling floors, walls, concrete surfaces, and bathrooms',
      'Tile sizes up to 2ft by 2ft',
      'For interior and exterior use',
      'Stays well bonded in cool or hot temperature variations',
      'Good workability with extended open time',
      'Available in Grey and White colours',
    ],
    applications: [
      'Porcelain, Ceramic & Terra Cotta Tiles',
      'Marble & Granite Tiles',
      'Floors & Walls',
      'Concrete Surfaces & Bathrooms',
      'Interior & Exterior Areas',
    ],
    specs: [
      { label: 'Formulation', value: 'Cement-Based, Polymer-Modified' },
      { label: 'Max Tile Size', value: 'Up to 2ft × 2ft' },
      { label: 'Packaging', value: '25 kg Bag' },
      { label: 'Available Colours', value: 'Grey & White' },
      { label: 'Setting Type', value: 'Standard Set · Extended Open Time' },
      { label: 'Application Scope', value: 'Interior & Exterior (Floors & Walls)' },
    ],
    brochureId: 'tds-tile-mortar',
  },
  {
    id: 'paint-guard-premio-skim-coat',
    code: 'MX-PG20',
    name: 'Paint Guard Premio Skim Coat',
    shortName: 'Paint Guard Premio',
    category: 'Plasters & Finishes',
    tagline: 'High-performance polymer-modified skim coat for ultra-smooth luxury finishes',
    description:
      'Paint Guard Premio is a high-quality polymer-modified skim coat product that guards the paint coats from inside. We ensure hassle-free, long-lasting, ultra-smooth luxury finishes for walls and soffits.',
    image: '/images/products/paint-guard-premio-skim-coat.jpg',
    highlightsImage: '/images/products/paint-guard-premio-highlights.jpg',
    availableColors: [{ name: 'Brighter White', hex: '#F9FAF8' }],
    featured: true,
    isEcoCertified: true,
    benefits: [
      'Long-lasting, ultra-smooth finish',
      'Easy to apply and achieve an ultra-smooth finish',
      'High bonding with wall surfaces and corrects unevenness',
      'Best for machine sanding with no cracks',
      'Brighter white finish',
      'For exterior and interior walls and soffits',
      'Lowest wastage due to high workability and extended open time',
      'Minimizes filler and paint cost due to low absorbance',
      'Saves on re-painting costs long term by protecting paint coats from the inside',
    ],
    applications: [
      'Interior & Exterior Walls',
      'Ceilings & Soffits',
      'Machine-Sanded Architectural Finishes',
      'Luxury Residential & Commercial Surfaces',
    ],
    specs: [
      { label: 'Formulation', value: 'Polymer-Modified High-Performance Skim Coat' },
      { label: 'Finish', value: 'Brighter White · Ultra-Smooth' },
      { label: 'Packaging', value: '20 kg Bag' },
      { label: 'Sanding', value: 'Best for Machine Sanding' },
      { label: 'Surface Protection', value: 'Crack-Resistant · Low Paint Absorbance' },
      { label: 'Application Scope', value: 'Interior & Exterior (Walls & Soffits)' },
    ],
    brochureId: 'tds-skim-coat',
  },
  {
    id: 'paint-guard-toro-exo-skim-coat',
    code: 'MX-TE20',
    name: 'Paint Guard Toro-Exo Skim Coat',
    shortName: 'Toro-Exo',
    category: 'Plasters & Finishes',
    tagline: 'High-strength, high-water-resistance polymer-modified skim coat',
    description:
      'Paint Guard TORO-EXO is a polymer-modified, high-strength, high-water-resistance skim coat product that guards the paint coats from inside. We ensure hassle-free, long-lasting, ultra-smooth luxury finishes for walls and soffits.',
    image: '/images/products/paint-guard-toro-exo-skim-coat.jpg',
    highlightsImage: '/images/products/paint-guard-toro-exo-highlights.jpg',
    availableColors: [{ name: 'Brighter White', hex: '#F9FAF8' }],
    featured: true,
    isEcoCertified: true,
    benefits: [
      'High-strength, high-water-resistance polymer-modified formulation',
      'Long-lasting, ultra-smooth finish',
      'Easy to apply and achieve an ultra-smooth finish',
      'High bonding with wall surfaces and corrects unevenness',
      'Best for machine sanding with no cracks',
      'Brighter white finish',
      'For exterior and interior walls and soffits',
      'Lowest wastage due to high workability and extended open time',
      'Minimizes filler cost due to low absorbance',
      'Saves on re-painting costs long term by protecting paint coats from the inside',
    ],
    applications: [
      'Exterior & Weather-Exposed Walls',
      'Interior Walls & Soffits',
      'High-Moisture & Humid Environments',
      'Machine-Sanded Luxury Surfaces',
    ],
    specs: [
      { label: 'Formulation', value: 'Polymer-Modified High-Strength Skim Coat' },
      { label: 'Protection', value: 'High Water Resistance · Crack-Resistant' },
      { label: 'Packaging', value: '20 kg Bag' },
      { label: 'Finish', value: 'Brighter White · Ultra-Smooth' },
      { label: 'Sanding', value: 'Best for Machine Sanding' },
      { label: 'Application Scope', value: 'Interior & Exterior (Walls & Soffits)' },
    ],
    brochureId: 'tds-skim-coat',
  },
  {
    id: 'plastmix-40',
    code: 'MX-PM40',
    name: 'PlastMix 40',
    shortName: 'PlastMix 40',
    category: 'Plasters & Finishes',
    tagline: 'High-strength ready-to-use wall plaster mortar — just mix with water',
    description:
      'PlastMix 40 is a premium-quality ready-to-use wall plaster mortar product, formulated with Portland cement, manufactured sand, polymers, and workability improvers, pre-mixed under the supervision of a well-trained production team at Maxeco’s manufacturing facility.',
    image: '/images/products/plastmix-40.jpg',
    featured: true,
    isEcoCertified: true,
    benefits: [
      'Ready to work — just mix with water',
      'Recommended for plastering cement blocks, fly ash blocks, clay bricks, and all concrete units or surfaces',
      'Recommended 3–20 mm thickness for interior and exterior walls',
      'Water resistant with higher strength than traditional sand-cement wall plasters',
      'More than double the speed of traditional sand-cement wall plasters due to excellent workability',
      'Significant time savings for building projects with minimal wastage and high wall adhesion',
      'Easy-to-handle 25 kg pack — convenient to store and work in limited spaces',
      'More eco-friendly and reduces building weight with thin plaster layers',
      'Economical choice for clever masons and painters',
      'Mixable by shovel or even more effectively with an electrical stirrer',
      'Now available in 12 colours',
    ],
    achievableFinishes: [
      'Float plaster finish',
      'Uniform rough plaster finish',
      'Smooth plaster finish',
      'Ultra-smooth finish',
      'Luxurious finishes using coloured PlastMix 40 products',
    ],
    applicationMethods: 'Trowel, spatula, or plaster sprayer',
    applications: [
      'Cement Blocks & Fly Ash Blocks',
      'Clay Bricks & Concrete Surfaces',
      'Interior & Exterior Walls',
      'Rough, Smooth & Coloured Luxury Finishes',
    ],
    specs: [
      { label: 'Formulation', value: 'Cement-Based, Polymer-Modified Ready-Mix' },
      { label: 'Plaster Thickness', value: '3 – 20 mm' },
      { label: 'Packaging', value: '25 kg Pack' },
      { label: 'Colours', value: 'Available in 12 Colours' },
      { label: 'Application Methods', value: 'Trowel, Spatula, or Plaster Sprayer' },
      { label: 'Mixing', value: 'Just Mix with Water (Shovel / Electrical Stirrer)' },
    ],
    brochureId: 'tds-wall-plaster',
  },
  {
    id: 'highbond-tile-adhesive',
    code: 'MX-HB25',
    name: 'HighBond Tile Adhesive',
    shortName: 'HighBond',
    category: 'Tile Adhesives',
    tagline: 'High-performance polymer-modified tile mortar for large-format tiles up to 3ft × 6ft',
    description:
      'Maxeco HighBond is a high-performance, polymer-modified tile adhesive formulated to lay all tile types up to 3 feet by 6 feet—ideal for floors, walls, concrete surfaces, bathrooms, and swimming pools.',
    image: '/images/products/highbond-tile-adhesive.jpg',
    highlightsImage: '/images/products/highbond-highlights.jpg',
    availableColors: [
      { name: 'Grey', hex: '#8E9296' },
      { name: 'White', hex: '#F4F4F1' },
    ],
    featured: true,
    isEcoCertified: true,
    benefits: [
      'Cement-based and polymer-modified high-performance formulation',
      'Recommended for laying all tile types: Porcelain, Ceramic, Terra Cotta, Marble, and Granite',
      'Recommended for tiling floors, walls, concrete surfaces, bathrooms, and swimming pools',
      'Tile sizes up to 3ft by 6ft',
      'For interior and exterior use',
      'Stays well bonded in cool or hot temperature variations',
      'Good workability with extended open time',
      'Available in Grey and White colours',
    ],
    applications: [
      'Large-Format Porcelain, Ceramic & Terra Cotta Tiles',
      'Marble & Granite Slabs (Up to 3ft × 6ft)',
      'Swimming Pools & Bathrooms',
      'Floors, Walls & Concrete Surfaces',
      'Interior & Exterior Areas',
    ],
    specs: [
      { label: 'Formulation', value: 'Cement-Based, Polymer-Modified High Performance' },
      { label: 'Max Tile Size', value: 'Up to 3ft × 6ft' },
      { label: 'Packaging', value: '25 kg Bag' },
      { label: 'Available Colours', value: 'Grey & White' },
      { label: 'Setting Type', value: 'Standard Set · Extended Open Time' },
      { label: 'Application Scope', value: 'Interior, Exterior, Bathrooms & Swimming Pools' },
    ],
    brochureId: 'tds-tile-mortar',
  },
  {
    id: 'glory-tita-cement',
    code: 'MX-GT20',
    name: 'GLORY TITA-CEMENT',
    shortName: 'Glory Tita-Cement',
    category: 'Titanium Systems',
    tagline: 'Premium crack-free titanium cement mix for artistic & luxurious finishes',
    description:
      'Glory Tita-Cement is a premium-quality cement-based wall and floor finishing product formulated using the latest polymer technology under the supervision of a well-trained production team at Maxeco’s manufacturing facility.',
    image: '/images/products/glory-tita-cement.jpg',
    highlightsImage: '/images/products/glory-tita-cement-highlights.jpg',
    featured: true,
    isEcoCertified: true,
    benefits: [
      'Crack-free titanium-cement mix',
      'Artistic and luxurious smooth finishes',
      'Recommended for walls, floors, soffits, columns, beams, and all types of concrete surfaces',
      'For interior and exterior use',
      'Creates water-resistant and strong surfaces',
      'Easy to apply, finish, and renew',
      'Now available in 12 colours',
      'Cost-effective and economical solution',
    ],
    applications: [
      'Walls & Floors',
      'Soffits, Columns & Beams',
      'All Concrete Walls & Surfaces',
      'Interior & Exterior Artistic Finishes',
    ],
    specs: [
      { label: 'Formulation', value: 'Polymer-Technology Titanium Cement Mix' },
      { label: 'Finish', value: 'Crack-Free · Artistic & Luxurious Smooth' },
      { label: 'Packaging', value: '20 kg Bag' },
      { label: 'Colours', value: 'Available in 12 Colours' },
      { label: 'Performance', value: 'Water-Resistant, Strong & Easy to Renew' },
      { label: 'Application Scope', value: 'Interior & Exterior (Walls, Floors, Soffits, Columns & Beams)' },
    ],
    brochureId: 'tds-titanium-cement',
  },
  {
    id: 'drimix-interior-max-skim-coat',
    code: 'MX-DM20',
    name: 'Dri-Mix Interior Max Skim Coat',
    shortName: 'Dri-Mix Interior Max',
    category: 'Plasters & Finishes',
    tagline: 'Polymer-modified wall putty & skim coat tailored for interior walls',
    description:
      'Drymix Interior Max is a high-quality polymer-modified skim coat product that guards the paint coats from inside and is especially recommended for interior walls. We ensure hassle-free, long-lasting, ultra-smooth luxury finishes for walls.',
    image: '/images/products/drimix-interior-max-skim-coat.jpg',
    highlightsImage: '/images/products/drimix-interior-max-highlights.jpg',
    availableColors: [{ name: 'Brighter White', hex: '#F9FAF8' }],
    featured: true,
    isEcoCertified: true,
    benefits: [
      'Long-lasting, ultra-smooth finish',
      'Easy to apply and achieve an ultra-smooth finish',
      'High bonding with wall surfaces and corrects unevenness',
      'Brighter white finish',
      'Especially recommended for interior walls',
      'Lowest wastage due to high workability and extended open time',
      'Minimises filler cost due to low absorbance',
      'Saves on re-painting costs long term by protecting paint coats from the inside',
      'Economical wall putty solution',
    ],
    applications: [
      'Interior Plastered Walls',
      'Residential Bedrooms, Living & Hallway Walls',
      'Commercial & Office Interiors',
      'Smooth Paint-Ready Wall Putty Base',
    ],
    specs: [
      { label: 'Formulation', value: 'Polymer-Modified Skim Coat / Wall Putty' },
      { label: 'Finish', value: 'Brighter White · Ultra-Smooth' },
      { label: 'Packaging', value: '20 kg Bag' },
      { label: 'Recommended Use', value: 'Interior Walls' },
      { label: 'Surface Protection', value: 'Crack-Resistant · Low Filler Absorbance' },
      { label: 'Value', value: 'High Workability · Economical' },
    ],
    brochureId: 'tds-skim-coat',
  },
  {
    id: 'dolomite-30',
    code: 'MX-DL50',
    name: 'DOLOMITE 30',
    shortName: 'Dolomite 30',
    category: 'Industrial Minerals',
    tagline: 'High-active natural dolomite fertilizer (CaCO₃·MgCO₃) for all crops',
    description:
      'Maxeco Minerals and Coatings Pvt Ltd offers high-quality dolomite, a versatile natural mineral product that serves as an excellent fertilizer. Rich in essential nutrients such as calcium and magnesium, its finely ground form ensures easy absorption by plants—enhancing soil structure, optimizing soil pH, and supporting higher yields across a wide variety of crops.',
    image: '/images/products/dolomite-30.jpg',
    featured: true,
    isEcoCertified: true,
    benefits: [
      'High-active natural dolomite mineral fertilizer (CaCO₃·MgCO₃)',
      'Rich in essential calcium and magnesium for healthy plant growth and development',
      'Finely ground form ensures rapid and easy absorption by plants',
      'Optimizes soil pH and corrects soil acidity',
      'Enhances soil structure and overall nutrient availability',
      'Promotes higher yields across all crop varieties',
    ],
    applications: [
      'Tea, Coconut & Rubber Plantations',
      'Paddy, Vegetable & Fruit Cultivation',
      'Acidic Soil pH Conditioning',
      'General Agricultural & Horticultural Crops',
    ],
    specs: [
      { label: 'Mineral Composition', value: 'Natural Dolomite (CaCO₃·MgCO₃)' },
      { label: 'Grade', value: 'High Active Finely Ground Fertilizer' },
      { label: 'Packaging', value: '50 kg Bag' },
      { label: 'Key Nutrients', value: 'Calcium (Ca) & Magnesium (Mg)' },
      { label: 'Crop Suitability', value: 'Suitable for All Crop Varieties' },
      { label: 'Primary Benefit', value: 'Soil pH Optimization & Higher Crop Yields' },
    ],
    brochureId: 'tds-minerals',
  },
  {
    id: 'calcium-carbonate-animal-feed',
    code: 'MX-CC25F',
    name: 'Calcium Carbonate Animal Feed Grade',
    shortName: 'CaCO₃ Feed Grade',
    category: 'Industrial Minerals',
    tagline: 'High-purity natural calcite (CaCO₃) calcium supplement for animal nutrition',
    description:
      'Maxeco Minerals and Coatings Pvt Ltd presents its premium Calcium Carbonate (Calcite – CaCO₃), tailored specifically for the animal feed industry. Packed with essential calcium, it promotes strong bone development, healthy teeth, stronger eggshells, and overall structural integrity across a wide range of livestock.',
    image: '/images/products/calcium-carbonate-animal-feed.jpg',
    featured: true,
    isEcoCertified: true,
    benefits: [
      'High-purity natural Calcite (CaCO₃) tailored for animal feed formulations',
      'Essential calcium supplement supporting strong bone development and healthy teeth',
      'Improves eggshell strength and laying productivity in poultry',
      'Enhances overall structural integrity, optimal growth, and livestock vitality',
      'Clean, batch-tracked 25 kg hygienic packaging',
      'Trusted quality from Maxeco Minerals and Coatings Pvt Ltd',
    ],
    applications: [
      'Poultry & Layer Feed Formulations',
      'Dairy Cattle & Livestock Nutrition',
      'Commercial Animal Feed Manufacturing',
      'Agricultural Mineral Supplementation',
    ],
    specs: [
      { label: 'Mineral Composition', value: 'Natural Calcite (CaCO₃)' },
      { label: 'Grade', value: 'Animal Feed Grade' },
      { label: 'Packaging', value: '25 kg Bag' },
      { label: 'Key Nutrient', value: 'High-Purity Essential Calcium' },
      { label: 'Quality Tracking', value: 'Batch-Tracked Hygienic Supply' },
      { label: 'Primary Benefit', value: 'Bone Strength, Eggshell Quality & Vitality' },
    ],
    brochureId: 'tds-minerals',
  },
  {
    id: 'calcium-carbonate-industrial',
    code: 'MX-CC25I',
    name: 'Calcium Carbonate',
    shortName: 'Calcium Carbonate',
    category: 'Industrial Minerals',
    tagline: 'Exceptional-purity CaCO₃ raw material for paints, coatings, plastics & more',
    description:
      'Maxeco Minerals and Coatings Pvt Ltd offers high-purity Calcium Carbonate (CaCO₃) as a versatile raw material for numerous industries. From paints, coatings, and plastics to paper, adhesives, and pharmaceuticals, our Calcium Carbonate enhances product properties, consistency, and manufacturing performance.',
    image: '/images/products/calcium-carbonate-industrial.jpg',
    featured: true,
    isEcoCertified: true,
    benefits: [
      'Exceptional purity and consistent mineral quality (CaCO₃)',
      'Versatile industrial raw material across diverse manufacturing sectors',
      'Enhances opacity, surface properties, and mechanical performance in end products',
      'Ideal for paints, architectural coatings, plastics, paper, adhesives, and pharmaceuticals',
      'Clean, batch-tracked 25 kg industrial packaging',
      'Reliable quality backed by Maxeco Minerals and Coatings Pvt Ltd',
    ],
    applications: [
      'Paints & Architectural Coatings',
      'Plastics & Polymer Compounds',
      'Paper & Adhesive Manufacturing',
      'Pharmaceutical & Specialty Industries',
    ],
    specs: [
      { label: 'Mineral Composition', value: 'High-Purity Calcium Carbonate (CaCO₃)' },
      { label: 'Grade', value: 'Industrial Raw Material Grade' },
      { label: 'Packaging', value: '25 kg Bag' },
      { label: 'Quality Tracking', value: 'Batch-Tracked Quality Control' },
      { label: 'Key Industries', value: 'Paints, Coatings, Plastics, Paper, Adhesives & Pharma' },
      { label: 'Primary Benefit', value: 'Superior Purity & End-Product Performance' },
    ],
    brochureId: 'tds-minerals',
  },
  {
    id: 'blockwork-mason-mortar',
    code: 'MX-BW25',
    name: 'BlockWork Mason Mortar',
    shortName: 'BlockWork',
    category: 'Plasters & Finishes',
    tagline: 'Polymer-modified ready-to-use cement-sand masonry mortar — just mix with water',
    description:
      'BlockWork is a premium-quality masonry unit-laying adhesive product formulated with Portland cement, manufactured sand, polymers, and workability improvers, pre-mixed under the supervision of a well-trained production team at Maxeco’s manufacturing facility.',
    image: '/images/products/blockwork-mason-mortar.jpg',
    highlightsImage: '/images/products/blockwork-highlights.png',
    featured: true,
    isEcoCertified: true,
    benefits: [
      'Ready to work — just mix with water',
      'Recommended for laying cement blocks, fly ash blocks, clay bricks, stones, and all concrete masonry units',
      'Water resistant and recommended for interior and exterior structural masonry walls',
      'Builds high-strength walls with superior adhesive power over traditional cement-sand mortar',
      'Easy-to-handle 25 kg pack — convenient to store and work in limited spaces',
      'Time saving with minimal wastage due to high adhesion and excellent workability',
      'More eco-friendly and economical masonry solution',
      'Now available in 12 colours for an attractive finish on exposed non-plastered walls',
    ],
    applications: [
      'Cement Blocks & Fly Ash Blocks',
      'Clay Bricks & Natural Stones',
      'Concrete Masonry Units',
      'Interior & Exterior Structural Walls',
      'Exposed Coloured Non-Plastered Walls',
    ],
    specs: [
      { label: 'Formulation', value: 'Polymer-Modified Cement-Sand Mortar' },
      { label: 'Masonry Units', value: 'Cement Blocks, Fly Ash, Clay Bricks, Stones & Concrete' },
      { label: 'Packaging', value: '25 kg Pack' },
      { label: 'Colours', value: 'Available in 12 Colours' },
      { label: 'Performance', value: 'Water-Resistant · High Bond Strength' },
      { label: 'Application Scope', value: 'Interior & Exterior Structural Masonry' },
    ],
    brochureId: 'tds-wall-plaster',
  },
];
