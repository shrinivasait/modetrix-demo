/** The six MODETRIX products, in the order a garment meets them. */
export const PRODUCTS = [
  { n: 'Design', verb: 'design', sub: 'Sketch to pattern' },
  { n: 'Insights', verb: 'forecast', sub: 'Know what will sell' },
  { n: 'Studio', verb: 'photograph', sub: 'On-model photos', live: true },
  { n: 'Fit', verb: 'try on', sub: 'Virtual try-on' },
  { n: 'Size', verb: 'size', sub: 'Right size, fewer returns' },
  { n: 'Style', verb: 'style', sub: 'Complete the look' },
] as const;
