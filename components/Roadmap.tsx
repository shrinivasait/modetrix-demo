'use client';
import { useState } from 'react';
import { SplitWords, Reveal } from './ui';

const ITEMS = [
  { n: 'Design', d: 'See a sketch as a finished garment, and draft graded patterns ready for the sample room.', live: true, img: 'design-champagne', at: '50% 60%' },
  { n: 'Insights', d: 'Trend and demand forecasting, so you make more of what sells.', img: 'result-rose', at: '50% 0' },
  { n: 'Studio', d: 'On-model photos from a product photo. No model, photographer or studio.', live: true, img: 'result-racing', at: '50% 0' },
  { n: 'Fit', d: 'Virtual try-on, so shoppers see a piece on themselves before they buy.', img: 'result-gown', at: '50% 0' },
  { n: 'Size', d: 'Steers each shopper to the right size and cuts returns.', img: 'result-blazer', at: '50% 0' },
  { n: 'Style', d: 'An AI stylist that builds complete looks and suggests what goes with what.', img: 'result-set', at: '50% 0' },
];

/** The six products as an index; the picture follows the row under the pointer or focus. */
export default function Roadmap() {
  const [on, setOn] = useState(0);
  return (
    <section className="section" id="platform" aria-labelledby="platform-h" style={{ background: 'var(--bg-2)' }}>
      <div className="wrap">
        <div className="section-head section-head--split">
          <SplitWords id="platform-h" as="h2" className="h2" text="Six products, from sketch to doorstep." italic={['doorstep.']} />
          <Reveal><p className="lead">One AI platform across the fashion retail chain. Design and Studio are open now. Planning, try-on, sizing and styling follow.</p></Reveal>
        </div>
        <div className="index">
          <ul>
            {ITEMS.map((it, i) => (
              <li key={it.n}>
                <a href={`/${it.n.toLowerCase()}/`} className={i === on ? 'is-on' : ''} onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)}>
                  <h3>{it.n}</h3>
                  <p>{it.d}</p>
                  <span className={it.live ? 'is-live' : ''}>{it.live ? 'Available now' : 'Coming soon'}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="index__frame" aria-hidden="true">
            {ITEMS.map((it, i) => <img key={it.n} src={`/media/${it.img}.webp`} alt="" loading="lazy" className={i === on ? 'is-on' : ''} style={{ objectPosition: it.at }} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
