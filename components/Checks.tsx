'use client';
import { useState } from 'react';
import { Reveal, SplitWords } from './ui';

export function Compare({ a, b, altA, altB, contain, start = 50, tagA = 'Before', tagB = 'Studio', pos: at = '50% 15%' }: { a: string; b: string; altA: string; altB: string; contain?: boolean; start?: number; tagA?: string; tagB?: string; pos?: string }) {
  const [pos, setPos] = useState(start);
  return (
    <div className="compare">
      <img src={b} alt={altB} loading="lazy" style={{ objectPosition: at }} />
      <div className="compare__top" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={a} alt={altA} loading="lazy" className={contain ? 'is-contain' : ''} style={{ objectPosition: at }} />
      </div>
      <span className="compare__line" style={{ left: `${pos}%` }}>
        <span className="compare__knob" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4 2 9l4 5M12 4l4 5-4 5" /></svg>
        </span>
      </span>
      <span className="compare__tag compare__tag--l">{tagA}</span>
      <span className="compare__tag compare__tag--r">{tagB}</span>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Slide to compare before and after" />
    </div>
  );
}

/** Two photos side by side: used where a moving line would cross a face. */
function Pair({ a, b, altA, altB }: { a: string; b: string; altA: string; altB: string }) {
  return (
    <div className="pair">
      <div><img src={a} alt={altA} loading="lazy" /><span>Before</span></div>
      <div><img src={b} alt={altB} loading="lazy" /><span>Studio</span></div>
    </div>
  );
}

const CARDS = [
  { t: 'Every print and trim', d: 'Cut-outs, piping and prints come through on the worn garment exactly as on the product.', a: '/media/detail-cutout-product.webp', b: '/media/detail-cutout-result.webp', altA: 'Product photo: black bodice with silver piping and shoulder cut-outs', altB: 'The same bodice on the model' },
  { t: 'The model’s face, exactly', d: 'Face, hair and background stay as in your photo, so your model is always the same person.', a: '/media/face-before.webp', b: '/media/face-after.webp', altA: 'The model before, in a white T-shirt', altB: 'The same face after, in a coral ball gown', still: true },
  { t: 'The colour you sell', d: 'The garment keeps its true colour, so shoppers get exactly what they ordered.', a: '/media/detail-rose-product.webp', b: '/media/detail-rose-result.webp', altA: 'Product photo of the rose-trimmed neckline', altB: 'The same neckline on the model', contain: true },
  { t: 'The cut as designed', d: 'Sleeves, hems and silhouette stay true to the product, from puff sleeves to a tiered skirt.', a: '/media/product-puff.webp', b: '/media/result-puff.webp', altA: 'Product photo of a white puff-sleeve dress', altB: 'The dress on the model, sleeves kept as in the product photo', still: true },
];

export default function Checks() {
  return (
    <section className="section" id="detail" aria-labelledby="detail-h" style={{ background: 'var(--bg-2)' }}>
      <div className="wrap">
        <div className="section-head section-head--split">
          <div style={{ display: 'grid', gap: 20 }}>
            <SplitWords id="detail-h" as="h2" className="h2" text="Every detail, kept." italic={['kept.']} />
          </div>
          <Reveal><p className="lead">Prints, trims, colour, cut and the model&rsquo;s face come through exactly as in your photos, so every image sells the real product.</p></Reveal>
        </div>
        <div className="checks-grid">
          {CARDS.map((c, i) => (
            <Reveal key={c.t} delay={(i % 2) * 0.12} y={50}>
              <article className="ccard">
                <div className="ccard__text">
                  <span className="ccard__n">0{i + 1}</span>
                  <h3>{c.t}</h3>
                  <p>{c.d}</p>
                </div>
                {c.still ? <Pair a={c.a} b={c.b} altA={c.altA} altB={c.altB} /> : <Compare a={c.a} b={c.b} altA={c.altA} altB={c.altB} contain={c.contain} />}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
