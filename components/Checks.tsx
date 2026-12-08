'use client';
import { useEffect, useState } from 'react';
import { Reveal, SplitWords } from './ui';

function Compare({ a, b, altA, altB, contain, start = 50, startSm }: { a: string; b: string; altA: string; altB: string; contain?: boolean; start?: number; startSm?: number }) {
  const [pos, setPos] = useState(start);
  useEffect(() => { if (startSm != null && matchMedia('(max-width: 639px)').matches) setPos(startSm); }, [startSm]);
  return (
    <div className="compare">
      <img src={b} alt={altB} loading="lazy" style={{ objectPosition: '50% 15%' }} />
      <div className="compare__top" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={a} alt={altA} loading="lazy" className={contain ? 'is-contain' : ''} style={{ objectPosition: '50% 15%' }} />
      </div>
      <span className="compare__line" style={{ left: `${pos}%` }}>
        <span className="compare__knob" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4 2 9l4 5M12 4l4 5-4 5" /></svg>
        </span>
      </span>
      <span className="compare__tag compare__tag--l">Before</span>
      <span className="compare__tag compare__tag--r">Studio</span>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Slide to compare before and after" />
    </div>
  );
}

const CARDS = [
  { t: 'Finds every print and trim', d: 'Each detailed patch of the product photo must reappear on the worn garment, cut-outs and piping included.', a: '/media/detail-cutout-product.webp', b: '/media/detail-cutout-result.webp', altA: 'Product photo: black bodice with silver piping and shoulder cut-outs', altB: 'The same bodice generated on the model' },
  { t: "Keeps the model's face exact", d: 'Face, hair and background stay exactly as in your photo, so the model stays the same person.', a: '/media/face-before.webp', b: '/media/face-after.webp', altA: 'The model before, in a white T-shirt', altB: 'The same face after, in a coral ball gown', start: 60 },
  { t: "Holds the product's colour", d: 'The garment is compared with the product photo, so shoppers get the colour they ordered.', a: '/media/detail-rose-product.webp', b: '/media/detail-rose-result.webp', altA: 'Product photo of the rose-trimmed neckline', altB: 'The same neckline on the model', contain: true },
  { t: 'Flags what it cannot confirm', d: 'A lost hand, a changed sleeve or a leftover belt marks the look Needs review, with the reason written down.', a: '/media/product-puff.webp', b: '/media/result-puff.webp', altA: 'Product photo of a white puff-sleeve dress', altB: 'The dress on the model, sleeves kept as in the product photo', contain: true, start: 40, startSm: 33 },
];

export default function Checks() {
  return (
    <section className="section" id="checks" aria-labelledby="checks-h" style={{ background: 'var(--bg-2)' }}>
      <div className="wrap">
        <div className="section-head section-head--split">
          <div style={{ display: 'grid', gap: 20 }}>
            <SplitWords id="checks-h" as="h2" className="h2" text="Five checks before an image ships." italic={['ships.']} />
          </div>
          <Reveal><p className="lead">A look that fails a check is made again until it passes, or is flagged for a quick look from your team.</p></Reveal>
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
                <Compare a={c.a} b={c.b} altA={c.altA} altB={c.altB} contain={c.contain} start={c.start} startSm={c.startSm} />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
