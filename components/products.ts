/** The six MODETRIX products, in the order a garment meets them. */
export const PRODUCTS = [
  { n: 'Design', slug: 'design', verb: 'design', sub: 'Sketches and patterns', live: true },
  { n: 'Insights', slug: 'insights', verb: 'forecast', sub: 'Know what will sell' },
  { n: 'Studio', slug: 'studio', verb: 'photograph', sub: 'On-model photos', live: true },
  { n: 'Fit', slug: 'fit', verb: 'try on', sub: 'Virtual try-on' },
  { n: 'Size', slug: 'size', verb: 'size', sub: 'Right size, fewer returns' },
  { n: 'Style', slug: 'style', verb: 'style', sub: 'Complete the look' },
] as const;
