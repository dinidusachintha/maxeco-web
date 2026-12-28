export interface TileProject {
  id: string;
  title: string;
  location: string;
  category: string;
  tileSpec: string;
  area: string;
  year: string;
  image: string;
  imageAlt: string;
  maxecoSystems: string[];
  summary: string;
  layoutSpan: 'wide' | 'tall';
}

export const TILE_FITTED_PROJECTS: TileProject[] = [
  {
    id: 'cinnamon-cove-villa',
    title: 'Cinnamon Cove Villa',
    location: 'Bentota, Sri Lanka',
    category: 'Pool Deck & Travertine Facade Tiling',
    tileSpec: '3ft × 6ft Honed Travertine Porcelain & Pool Ceramic Tiles',
    area: '6,400 sq.ft',
    year: '2025',
    image: '/images/hero-architecture.jpg',
    imageAlt:
      'Sunlit luxury tropical villa pool deck and exterior walls clad in precision-fitted large-format honed travertine porcelain tiles',
    maxecoSystems: ['HighBond Tile Adhesive', 'Paint Guard Toro-Exo Skim Coat'],
    summary:
      'Expansive poolside terraces, submerged infinity pool tiling, and exterior travertine wall cladding engineered with polymer-modified HighBond adhesive for zero hollow spots under coastal thermal cycles.',
    layoutSpan: 'wide',
  },
  {
    id: 'horton-place-residences',
    title: 'Horton Place Residences',
    location: 'Colombo 07, Sri Lanka',
    category: 'Large-Format Wall & Bath Tiling',
    tileSpec: '3ft × 6ft Bookmatched Veined Travertine Porcelain Slabs',
    area: '11,200 sq.ft',
    year: '2025',
    image: '/images/prod-tilemortar.jpg',
    imageAlt:
      'Sunlit minimalist luxury bathroom clad floor-to-ceiling in large-format honed travertine porcelain wall and floor tiles with hairline joints',
    maxecoSystems: ['HighBond Tile Adhesive', 'TileFix Tile Adhesive'],
    summary:
      'Floor-to-ceiling large-format porcelain wall panels, monolithic tiled wet zones, and zero-lippage bathroom floor planes installed with high-grab polymer-modified Maxeco tile adhesives.',
    layoutSpan: 'tall',
  },
  {
    id: 'galle-horizon-rooftop',
    title: 'Galle Horizon Rooftop',
    location: 'Galle, Sri Lanka',
    category: 'Infinity Pool & Exterior Granite Deck',
    tileSpec: '2ft × 2ft Anti-Slip Granite & Matte Porcelain Deck Slabs',
    area: '5,200 sq.ft',
    year: '2025',
    image: '/images/prod-waterproofing.jpg',
    imageAlt:
      'Luxury rooftop infinity pool deck fitted with precision-aligned large-format matte grey granite and porcelain exterior tiles',
    maxecoSystems: ['HighBond Tile Adhesive', 'PlastMix 40'],
    summary:
      'Weather-exposed rooftop pool coping and exterior porcelain decking engineered to stay firmly bonded through heavy monsoon rain, intense UV heat, and continuous poolside immersion.',
    layoutSpan: 'tall',
  },
  {
    id: 'kandy-ridge-courtyard',
    title: 'Kandy Ridge Courtyard',
    location: 'Kandy, Sri Lanka',
    category: 'Seamless Interior Porcelain Flooring',
    tileSpec: '2ft × 2ft Honed Limestone-Finish Porcelain Floor Tiles',
    area: '8,750 sq.ft',
    year: '2024',
    image: '/images/hero-interior.jpg',
    imageAlt:
      'Sunlit modern residential living space with expansive seamless large-format honed porcelain floor tiles overlooking a lush courtyard garden',
    maxecoSystems: ['TileFix Tile Adhesive', 'Paint Guard Premio Skim Coat'],
    summary:
      'Continuous matte porcelain floor tiling across open-plan living galleries and garden thresholds, paired with ultra-smooth Premio skim-coated architectural walls for effortless daylight reflection.',
    layoutSpan: 'wide',
  },
];
