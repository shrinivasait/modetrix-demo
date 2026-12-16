'use client';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Arrow, SplitWords } from './ui';

const PLATES = {
  design: { n: 'Design', d: 'See a sketch as a finished garment. Draft graded patterns for the styles you put into production.', before: '', after: '/media/design-blush.webp', alt: 'Blush pink off-shoulder gown with ruffled sleeves and a tiered ruffle train, on a dress form', inset: '/media/design-blush-sketch.webp', altInset: 'The pencil sketch of the gown' },
  studio: { n: 'Studio', d: 'See your product photo worn by a model, ready for the listing.', before: '/media/model-m3.webp', after: '/media/result-cutout-lg.webp', alt: 'A model in a black cut-out mini dress with silver piping', inset: '/media/product-cutout.webp', altInset: 'Product photo of the same dress' },
} as const;
type Key = keyof typeof PLATES;

function Plate({ k }: { k: Key }) {
  const p = PLATES[k];
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  return (
    <div ref={ref} className={`plate plate--${k}${seen ? ' is-in' : ''}`}>
      <div className="plate__zoom">
        {p.before && <img src={p.before} alt="" loading="lazy" />}
        {/* not lazy: Chrome will not fetch a lazy image while it is fully clipped, so the reveal would play empty */}
        <img className="plate__after" src={p.after} alt={p.alt} fetchPriority="low" />
      </div>
      <span className="plate__seam" aria-hidden="true" />
      <img className="plate__inset" src={p.inset} alt={p.altInset} loading="lazy" />
    </div>
  );
}

/** The products a visitor can use today: two large plates, or one spread when `only` is set. */
export default function Available({ only, title = 'Two products, ready today.', italic = ['ready', 'today.'] }: { only?: Key; title?: string; italic?: string[] }) {
  if (only) {
    const p = PLATES[only];
    return (
      <section className="section" id="ready" aria-labelledby="ready-h">
        <div className="wrap">
          <a className="ready__link spread" href={`/${only}/`}>
            <div className="spread__text">
              <SplitWords id="ready-h" as="h2" className="h2" text={title} italic={italic} />
              <p className="lead">{p.d}</p>
              <span className="ready__go">See {p.n}<Arrow /></span>
            </div>
            <Plate k={only} />
          </a>
        </div>
      </section>
    );
  }
  return (
    <section className="section" id="ready" aria-labelledby="ready-h">
      <div className="wrap">
        <SplitWords id="ready-h" as="h2" className="h2" text={title} italic={italic} />
        <div className="ready">
          {(['design', 'studio'] as const).map((k) => (
            <a key={k} className="ready__link" href={`/${k}/`}>
              <Plate k={k} />
              <div className="ready__row"><h3>{PLATES[k].n}</h3><span className="ready__go">See {PLATES[k].n}<Arrow /></span></div>
              <p>{PLATES[k].d}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
