'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState, type ReactNode } from 'react';
import { Arrow, DEMO } from './ui';

const ease = [0.22, 1, 0.36, 1] as const;
const STEP = 3600;

/* One garment, followed through all six products. */
const STAGES = ['Design', 'Insights', 'Studio', 'Fit', 'Size', 'Style'] as const;

const ICONS: Record<(typeof STAGES)[number], ReactNode> = {
  Design: <path d="M4 20 15 9l3 3L7 23H4v-3Zm13-13 2-2 3 3-2 2" />,
  Insights: <path d="M4 20V13m6 7V8m6 12v-9m6 9V4" />,
  Studio: <><rect x="3" y="7" width="20" height="14" rx="3" /><circle cx="13" cy="14" r="4" /><path d="M9 7l1.5-3h5L17 7" /></>,
  Fit: <path d="M9 3 4 6l2 5 2-1v12h10V10l2 1 2-5-5-3a4 4 0 0 1-8 0Z" />,
  Size: <><rect x="2" y="9" width="22" height="8" rx="2" /><path d="M6 9v4m4-4v3m4-3v4m4-4v3" /></>,
  Style: <><rect x="3" y="3" width="9" height="9" rx="2" /><rect x="14" y="3" width="9" height="9" rx="2" /><rect x="3" y="14" width="9" height="9" rx="2" /><path d="M18.5 15.5v6m-3-3h6" /></>,
};

/* rows already through the platform */
const DONE = [
  { n: 'Rose corset dress', img: 'thumb-rose' },
  { n: 'Tailored blazer', img: 'thumb-blazer' },
  { n: 'Racing suit', img: 'thumb-racing' },
  { n: 'Classic white tee', img: 'thumb-tee' },
  { n: 'Puff sleeve top', img: 'thumb-puff' },
  { n: 'Cut-out dress', img: 'thumb-cutout' },
  { n: 'Linen co-ord', img: 'thumb-coord' },
  { n: 'Two-piece set', img: 'thumb-set' },
];
const RESULT = ['Pattern', 'High', '4 shots', 'Ready', 'XS–XL', '3 looks'];

function Cell({ i, s, value }: { i: number; s: number; value: string }) {
  if (i < s) return <span className="pf__ok"><i aria-hidden="true" />{value}</span>;
  if (i === s) return <span className="pf__work"><i aria-hidden="true" />Working</span>;
  return <span className="pf__wait" />;
}

function Preview({ s }: { s: number }) {
  switch (s) {
    case 0:
      return (
        <div className="pv pv--design">
          <svg viewBox="0 0 120 200" aria-hidden="true">
            <path d="M8 10h40l-3 70H11Z" /><path d="M72 10h40l-3 70H75Z" /><path d="M14 100h34l10 92H4Z" /><path d="M72 100h34l10 92H62Z" />
          </svg>
          <img className="pv__sketch" src="/media/sketch-gown.webp" alt="" />
          <div className="pv__flat pv__ghost"><img src="/media/product-gown.webp" alt="" /></div>
        </div>
      );
    case 1:
      return (
        <div className="pv pv--insights">
          <div className="pv__flat"><img src="/media/product-gown.webp" alt="" /></div>
          <div className="pv__chart">
            <p>Demand forecast</p>
            <strong>Rising</strong>
            <div className="pv__bars">{[24, 32, 28, 44, 52, 74, 96].map((h, k) => <i key={k} className={k > 4 ? 'is-f' : ''} style={{ height: `${h}%`, animationDelay: `${k * 0.08}s` }} />)}</div>
          </div>
        </div>
      );
    case 2:
      return (
        <div className="pv pv--studio">
          <div className="pv__flat"><img src="/media/product-gown.webp" alt="" /></div>
          <div className="pv__shot">
            <img src="/media/model-m3.webp" alt="" />
            <img className="pv__after" src="/media/result-gown.webp" alt="" />
            <span className="pv__seam" aria-hidden="true" />
          </div>
        </div>
      );
    case 3:
      return (
        <div className="pv pv--fit">
          <div className="pv__you"><img src="/media/model-m3.webp" alt="" /><small>Shopper&rsquo;s photo</small></div>
          <div className="pv__phone"><img src="/media/result-gown.webp" alt="" /><span>Try it on</span></div>
        </div>
      );
    case 4:
      return (
        <div className="pv pv--size">
          <img src="/media/result-gown.webp" alt="" />
          <div className="pv__card">
            <p>Best size</p>
            <strong>S</strong>
            <div className="pv__sz">{['XS', 'S', 'M', 'L', 'XL'].map((z) => <i key={z} className={z === 'S' ? 'is-on' : ''}>{z}</i>)}</div>
            <small>True to size at the waist</small>
          </div>
        </div>
      );
    default:
      return (
        <div className="pv pv--style">
          <img className="pv__main" src="/media/result-gown.webp" alt="" />
          <div className="pv__looks">
            <p>Complete the edit</p>
            {['result-rose', 'result-cutout', 'result-puff'].map((r) => <img key={r} src={`/media/${r}.webp`} alt="" />)}
          </div>
        </div>
      );
  }
}

export default function HeroPlatform() {
  const [s, setS] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('hero-dark');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setPaused(true); setS(2); }
    const q = Number(new URLSearchParams(location.search).get('stage'));
    if (q >= 1 && q <= STAGES.length) { setPaused(true); setS(q - 1); }
    return () => document.documentElement.classList.remove('hero-dark');
  }, []);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setS((n) => (n + 1) % STAGES.length), STEP);
    return () => clearTimeout(t);
  }, [s, paused]);

  return (
    <section className="pf dark" id="top" aria-labelledby="hero-h">
      <div className="wrap pf__head">
        <div>
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.1 }}>Design to doorstep</motion.p>
          <motion.h1 id="hero-h" className="pf__h1" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease, delay: 0.2 }}>
            The AI platform for <em>fashion retail.</em>
          </motion.h1>
        </div>
        <motion.div className="pf__side" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.45 }}>
          <p>Six AI products run a garment&rsquo;s whole life: designed, forecast, photographed, tried on, sized and styled. Studio is live today.</p>
          <div className="hero__cta">
            <a className="btn btn--gold btn--lg" href={DEMO}>Book a demo<Arrow /></a>
            <a className="btn btn--ghost btn--lg" href="#platform">See the products</a>
          </div>
        </motion.div>
      </div>

      <div className="wrap">
        <motion.div className="pf__app" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5, ease, delay: 0.5 }}>
          <div className="pf__bar">
            <span className="pf__mark" aria-hidden="true">M</span>
            <span className="pf__crumb"><span className="pf__cx">Collections <b>/</b> </span>Summer 27</span>
            <span className="pf__live"><i aria-hidden="true" />Studio live</span>
            <button type="button" className="pf__pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Play the platform tour' : 'Pause the platform tour'}>
              {paused ? <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9l7.5-4.5Z" /></svg> : <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5h2v9H3Zm4 0h2v9H7Z" /></svg>}
            </button>
          </div>

          <div className="pf__body">
            <nav className="pf__rail" aria-label="Products">
              {STAGES.map((n, i) => (
                <button key={n} type="button" className={i === s ? 'is-on' : i < s ? 'is-done' : ''} aria-pressed={i === s} onClick={() => { setS(i); setPaused(true); }}>
                  <svg viewBox="0 0 26 26" aria-hidden="true">{ICONS[n]}</svg>
                  <span className="pf__rl">{n}</span>
                  {i === s && !paused && <span key={s} className="pf__tick" style={{ animationDuration: `${STEP}ms` }} aria-hidden="true" />}
                </button>
              ))}
            </nav>

            <div className="pf__table" role="table" aria-label="Summer 27 collection">
              <div className="pf__row pf__row--h" role="row">
                <span role="columnheader">Garment</span>
                {STAGES.map((n, i) => <span key={n} role="columnheader" className={i === s ? 'is-on' : ''}>{n}</span>)}
              </div>
              <div className="pf__row is-new" role="row">
                <span role="cell" className="pf__g"><img src="/media/thumb-gown.webp" alt="" />Coral ruffle gown</span>
                {STAGES.map((n, i) => <span key={n} role="cell" className={i === s ? 'is-on' : ''}><Cell i={i} s={s} value={RESULT[i]} /></span>)}
              </div>
              {DONE.map((r) => (
                <div className="pf__row" role="row" key={r.n}>
                  <span role="cell" className="pf__g"><img src={`/media/${r.img}.webp`} alt="" />{r.n}</span>
                  {STAGES.map((n, i) => <span key={n} role="cell"><span className="pf__ok is-quiet"><i aria-hidden="true" />{RESULT[i]}</span></span>)}
                </div>
              ))}
            </div>

            <div className="pf__canvas">
              <div className="pf__ctop">
                <span>{STAGES[s]}</span>
                <small>Coral ruffle gown</small>
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={s} className="pf__pv" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease }}>
                  <Preview s={s} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
