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
    category: 'Pool Deck & Exterior Tiling',
    tileSpec: '3ft × 6ft Honed Travertine Porcelain & Pool Ceramic Mosaic',
    area: '6,400 sq.ft',
    year: '2025',
    image: '/images/projects/cinnamon-cove-villa.jpg',
    imageAlt:
      'Sunlit luxury coastal villa pool deck paved with large-format cream travertine porcelain tiles and ceramic mosaic infinity pool',
    maxecoSystems: ['HighBond Tile Adhesive', 'Paint Guard Toro-Exo Skim Coat'],
    summary:
      'Expansive poolside terraces, submerged infinity pool tiling, and exterior travertine stone cladding engineered with polymer-modified HighBond adhesive for zero hollow spots under coastal thermal cycles.',
    layoutSpan: 'wide',
  },
  {
    id: 'horton-place-residences',
    title: 'Horton Place Residences',
    location: 'Colombo 07, Sri Lanka',
    category: 'Large-Format Marble Wall & Floor',
    tileSpec: '3ft × 6ft Bookmatched Calacatta Marble Porcelain Slabs',
    area: '11,200 sq.ft',
    year: '2025',
    image: '/images/projects/horton-place-residences.jpg',
    imageAlt:
      'Double-height sunlit modern residence featuring floor-to-ceiling bookmatched white Calacatta marble porcelain wall and floor tiles',
    maxecoSystems: ['HighBond Tile Adhesive', 'Paint Guard Premio Skim Coat'],
    summary:
      'Double-height luxury interiors featuring precision-aligned vertical bookmatched porcelain slabs with razor-thin hairline joints, complemented by ultra-smooth Premio skim-coated ceilings.',
    layoutSpan: 'tall',
  },
  {
    id: 'kandy-ridge-spa',
    title: 'Kandy Ridge Spa Suite',
    location: 'Kandy, Sri Lanka',
    category: 'Wet-Area & Boutique Sanctuary',
    tileSpec: '2ft × 2ft Matte Basalt Porcelain & Veined Limestone Ceramic',
    area: '3,850 sq.ft',
    year: '2024',
    image: '/images/projects/kandy-ridge-spa.jpg',
    imageAlt:
      'Luxury boutique spa bathroom clad in large-format matte basalt and veined limestone ceramic wall and floor tiles',
    maxecoSystems: ['TileFix Tile Adhesive', 'GLORY TITA-CEMENT'],
    summary:
      'Moisture-resilient bathroom and rain-shower suites precision-tiled with TileFix polymer-modified adhesive and paired with water-resistant crack-free Glory Tita-Cement architectural finishes.',
    layoutSpan: 'tall',
  },
  {
    id: 'galle-horizon-pavilion',
    title: 'Galle Horizon Pavilion',
    location: 'Galle, Sri Lanka',
    category: 'Indoor-Outdoor Granite & Porcelain',
    tileSpec: '2ft × 2ft Granite & 3ft × 6ft Matte Architectural Porcelain',
    area: '9,100 sq.ft',
    year: '2025',
    image: '/images/projects/galle-horizon-pavilion.jpg',
    imageAlt:
      'Contemporary double-height reception pavilion and outdoor terrace with continuous large-format granite and matte grey porcelain floor tiling',
    maxecoSystems: ['HighBond Tile Adhesive', 'TileFix Tile Adhesive', 'PlastMix 40'],
    summary:
      'Continuous architectural floor plane extending from a double-height reception lobby onto a sunlit reflecting-pool terrace, anchored with dual-grade Maxeco adhesives over PlastMix 40 substrates.',
    layoutSpan: 'wide',
  },
];
