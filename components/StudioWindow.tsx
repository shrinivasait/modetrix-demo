'use client';
import { useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Reveal, SplitWords } from './ui';

type Row = { t: string; who: string; sub: string; st: 'done' | 'queued'; date: string };
const ROWS: Row[] = [
  { t: 'coord', who: 'Linen co-ord', sub: 'Set · two layers', st: 'queued', date: '6 Dec' },
  { t: 'tee', who: 'White tee', sub: 'Upper body', st: 'done', date: '6 Dec' },
  { t: 'puff', who: 'Puff-sleeve dress', sub: 'Full body', st: 'done', date: '6 Dec' },
  { t: '', who: 'Leather tote', sub: 'Accessory', st: 'done', date: '5 Dec' },
  { t: 'blazer', who: 'Tailored blazer', sub: 'Outerwear', st: 'done', date: '4 Dec' },
  { t: 'set', who: 'Two-piece outfit', sub: 'Set · two layers', st: 'done', date: '4 Dec' },
  { t: 'gown', who: 'Ruffled ball gown', sub: 'Full body', st: 'done', date: '3 Dec' },
  { t: 'rose', who: 'Rose-trim dress', sub: 'Full body', st: 'done', date: '3 Dec' },
  { t: 'cutout', who: 'Cut-out mini dress', sub: 'Full body', st: 'done', date: '3 Dec' },
  { t: 'racing', who: 'Racing suit', sub: 'Full body', st: 'done', date: '2 Dec' },
];
const KEPT = ['Print and trims', 'Model’s face', 'True colour', 'Pose', 'Sleeve length'];
const LABEL = { done: 'Ready', queued: 'Queued' } as const;

export default function StudioWindow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-20% 0px' });
  const [first, setFirst] = useState<'queued' | 'work' | 'done'>('queued');

  useEffect(() => {
    if (!inView) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setFirst('done'); return; }
    let step = 0;
    setFirst('work');
    const id = setInterval(() => {
      step++;
      if (step === 4) setFirst('done');
      if (step === 8) { step = 0; setFirst('work'); }
    }, 700);
    return () => clearInterval(id);
  }, [inView]);

  return (
    <section className="section" id="studio" aria-labelledby="studio-h">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div style={{ display: 'grid', gap: 20 }}>
            <SplitWords id="studio-h" as="h2" className="h2" text="Every look, true to the product." italic={['true']} />
          </div>
          <Reveal><p className="lead">Pick a model photo and a product photo. Studio dresses the model in your exact garment and hands you an image ready for the listing.</p></Reveal>
        </div>
        <Reveal y={60}>
          <div className="app" ref={ref} role="img" aria-label="The MODETRIX Studio window: ten looks with their status, and the open look, a white tee on a model, ready for the listing">
            <div className="app__chrome">
              <span className="app__dots"><i /><i /><i /></span>
              <span className="app__crumb"><svg width="14" height="14" viewBox="0 0 24 24"><path d="M3 3 21 21M21 3 3 21" stroke="#c4704f" strokeWidth="3" strokeDasharray="4.6 2.6" fill="none" /></svg>Studio / <b>Looks</b></span>
              <span className="app__search">⌕ Search looks</span>
            </div>
            <div className="app__list">
              {ROWS.map((r, i) => {
                const st = i === 0 ? first : r.st;
                const cls = st === 'done' ? 'app__st--done' : st === 'work' ? 'app__st--work' : '';
                const label = st === 'work' ? 'In the studio' : LABEL[st as keyof typeof LABEL];
                return (
                  <div className={`app__row${i === 1 ? ' is-on' : ''}`} key={r.who}>
                    <span className={`app__thumb${r.t ? '' : ' app__thumb--ini'}`}>{r.t ? <img src={`/media/thumb-${r.t}.webp`} alt="" /> : 'LT'}</span>
                    <span className="app__who">{r.who}</span>
                    <span className="app__sub">{r.sub} · {r.date}</span>
                    <span className={`app__st ${cls}`}>{label}</span>
                  </div>
                );
              })}
            </div>
            <div className="app__open">
              <div className="app__head"><b>White tee</b><span className="app__badge">Ready</span><span className="app__meta">Marketplace-ready · 3:4</span></div>
              <div className="app__inputs">
                <img src="/media/model-knit.webp" alt="" />
                <img src="/media/product-tee.webp" alt="" />
              </div>
              <div className="app__result">
                <img src="/media/result-tee.webp" alt="" />
              </div>
              <div className="kept">
                <div className="kept__head">Kept true to the product</div>
                <ul>{KEPT.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
