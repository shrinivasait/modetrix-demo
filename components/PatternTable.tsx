'use client';
import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { NEST } from './patternData';
import { Reveal, SplitWords } from './ui';

const SIZES = [6, 8, 10, 12, 14, 16, 18, 20, 22, 24];
/* finished garment in cm, and metres of 150 cm cloth, from the sheath dress tech pack */
const M: Record<string, number[]> = {
  Bust: [82, 86, 90, 94, 98, 103, 108, 113, 118, 123],
  Waist: [59, 63, 67, 71, 75, 80.1, 85.1, 90.1, 95.1, 100.1],
  Hip: [86, 90, 94, 98, 102, 107, 112, 117, 122, 127],
  'Back length': [97, 98, 99, 100, 101, 102, 103, 104, 105, 106],
};
const CLOTH = [1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5];
/* every box is 388 mm wide, so the four pieces share one scale */
const PIECES = [
  ['bodice_front', 'Bodice front', '14 200 388 520'],
  ['bodice_back', 'Bodice back', '392 200 388 520'],
  ['skirt_front', 'Skirt front', '770 10 388 710'],
  ['skirt_back', 'Skirt back', '1147 10 388 710'],
] as const;

export default function PatternTable() {
  const [i, setI] = useState(3);
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -20% 0px' });
  const size = SIZES[i];
  return (
    <section className="section dark pt" id="pattern" aria-labelledby="pattern-h">
      <div className="wrap">
        <div className="section-head section-head--split">
          <SplitWords id="pattern-h" as="h2" className="h2" text="A pattern in every size you sell." italic={['every', 'size']} />
          <Reveal><p className="lead">This is a knee-length sheath dress, drafted and graded from UK 6 to 24. Seam allowance, darts and grainlines are already on the pieces.</p></Reveal>
        </div>
        <div className="pt__panel" ref={ref}>
          <div className="pt__sizes" role="group" aria-label="Dress size, UK">
            <span aria-hidden="true">UK</span>
            {SIZES.map((s, k) => <button key={s} type="button" aria-pressed={k === i} aria-label={`UK ${s}`} onClick={() => setI(k)}>{s}</button>)}
          </div>
          <div className="pt__pieces">
            {PIECES.map(([id, name, box]) => (
              <div key={id} className="pt__piece">
                <svg viewBox={box} role="img" aria-label={`${name}, UK ${size}`}>
                  {SIZES.map((s) => <path key={s} className="pt__ghost" d={NEST[id].cut[s]} />)}
                  <motion.path key={`i${size}`} className="pt__in" d={NEST[id].in[size]} initial={{ opacity: 0 }} animate={seen ? { opacity: 1 } : undefined} transition={{ duration: 0.4, delay: 0.5 }} />
                  <motion.path key={`c${size}`} className="pt__cut" d={NEST[id].cut[size]} initial={{ pathLength: 0 }} animate={seen ? { pathLength: 1 } : undefined} transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }} />
                </svg>
                <span>{name}</span>
              </div>
            ))}
          </div>
          <dl className="pt__m">
            {Object.entries(M).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v[i]}<small>cm</small></dd></div>)}
            <div><dt>Cloth, 150 cm wide</dt><dd>{CLOTH[i].toFixed(2)}<small>m</small></dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
