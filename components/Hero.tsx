'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState, type ReactNode } from 'react';
import { Arrow, DEMO } from './ui';

const ease = [0.22, 1, 0.36, 1] as const;
const sew = [0.65, 0, 0.35, 1] as const;
const HOLD = 5600;
const STEP = 2400;

// the centre of the platform: Studio sewing real looks onto the model's own photo
const LOOKS = [
  { k: 'racing', model: 'model-racing', name: 'racing suit', pos: '50% 18%' },
  { k: 'gown', model: 'model-m3', name: 'ruffled ball gown', pos: '50% 16%' },
  { k: 'blazer', model: 'model-blazer', name: 'tailored blazer', pos: '50% 14%' },
  { k: 'rose', model: 'model-m3', name: 'rose-trim dress', pos: '50% 16%' },
  { k: 'set', model: 'model-set', name: 'two-piece set', pos: '50% 20%' },
];

const FACTS = [
  ['6 products', 'One platform, design to doorstep'],
  ['Studio', 'AI photoshoots, available now'],
  ['Minutes', 'Not weeks, for a catalogue image'],
  ['3:4', 'Marketplace-ready images'],
];

/* the six products, in the order a garment meets them */
const NODES: { n: string; sub: string; live?: boolean; side: 'l' | 'r'; body: ReactNode }[] = [
  {
    n: 'Design', sub: 'Sketch to pattern', side: 'l',
    body: (
      <div className="node__design">
        <img src="/media/product-gown.webp" alt="" />
        <svg viewBox="0 0 120 44" aria-hidden="true">
          <path d="M6 40 12 6h22l6 34Z" /><path d="M48 40 56 4h18l10 36Z" /><path d="M92 40c0-18 4-30 12-34 8 4 12 16 12 34Z" />
        </svg>
      </div>
    ),
  },
  {
    n: 'Insights', sub: 'Know what will sell', side: 'l',
    body: (
      <div className="node__bars" aria-hidden="true">
        {[30, 42, 36, 52, 48, 66, 74, 92].map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 0.12}s` }} />)}
      </div>
    ),
  },
  {
    n: 'Studio', sub: 'On-model photos', live: true, side: 'l',
    body: (
      <div className="node__studio">
        <img className="is-flat" src="/media/product-racing.webp" alt="" />
        <span className="node__arrow" aria-hidden="true" />
        <img src="/media/result-racing.webp" alt="" />
        <img src="/media/result-cutout.webp" alt="" />
      </div>
    ),
  },
  {
    n: 'Fit', sub: 'Virtual try-on', side: 'r',
    body: (
      <div className="node__fit">
        <img src="/media/result-tee.webp" alt="" />
        <span className="node__pill">Try it on</span>
      </div>
    ),
  },
  {
    n: 'Size', sub: 'Right size, fewer returns', side: 'r',
    body: (
      <div className="node__size" aria-hidden="true">
        {['XS', 'S', 'M', 'L', 'XL'].map((s) => <i key={s} className={s === 'M' ? 'is-on' : ''}>{s}</i>)}
      </div>
    ),
  },
  {
    n: 'Style', sub: 'Complete the look', side: 'r',
    body: (
      <div className="node__style">
        {['blazer', 'set', 'tee', 'rose'].map((t) => <img key={t} src={`/media/thumb-${t}.webp`} alt="" />)}
        <span className="node__plus" aria-hidden="true">+</span>
      </div>
    ),
  },
];

export default function Hero() {
  const [i, setI] = useState(0);
  const [on, setOn] = useState(2);
  const [still, setStill] = useState(false);
  const look = LOOKS[i];

  useEffect(() => {
    setStill(matchMedia('(prefers-reduced-motion: reduce)').matches);
    LOOKS.forEach((l) => ['/media/' + l.model, '/media/result-' + l.k].forEach((u) => { new Image().src = u + '.webp'; }));
  }, []);
  useEffect(() => {
    if (still) return;
    const t = setTimeout(() => setI((n) => (n + 1) % LOOKS.length), HOLD);
    return () => clearTimeout(t);
  }, [i, still]);
  useEffect(() => {
    if (still) return;
    const t = setInterval(() => setOn((n) => (n + 1) % NODES.length), STEP);
    return () => clearInterval(t);
  }, [still]);

  const line = (text: string, n: number, italic = false) => (
    <span className="split__w" style={{ display: 'block' }}>
      <motion.span className="split__i" initial={{ y: '110%' }} animate={{ y: '0%' }} transition={{ duration: 1.3, ease, delay: 0.3 + n * 0.12 }}>
        {italic ? <em>{text}</em> : text}
      </motion.span>
    </span>
  );

  return (
    <section className="hero" id="top" aria-labelledby="hero-h">
      <div className="wrap hero__inner">
        <div className="hero__copy">
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }}>Design to doorstep</motion.p>
          <h1 id="hero-h" aria-label="MODETRIX: the AI platform for fashion retail.">
            <span aria-hidden="true">
              {line('The AI platform', 0)}
              {line('for fashion', 1)}
              {line('retail.', 2, true)}
            </span>
          </h1>
          <motion.p className="hero__lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.8 }}>
            Six AI products across the retail chain: design, plan, photograph, try on, size and style. One platform for brands, sellers and manufacturers, starting today with Studio.
          </motion.p>
          <motion.div className="hero__cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.95 }}>
            <a className="btn btn--gold btn--lg" href={DEMO}>Book a demo<Arrow /></a>
            <a className="btn btn--ghost btn--lg" href="#platform">See the products</a>
          </motion.div>
        </div>

        <div className="hub" role="img" aria-label="The MODETRIX platform: Design, Insights, Studio, Fit, Size and Style connected around a model photo that Studio is dressing">
          <motion.div className="hub__frame" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.6, ease, delay: 0.35 }}>
            {/* one thread connects every product */}
            <svg className="hub__ring" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="98" className="hub__ring-outer" />
              <circle cx="100" cy="100" r="88" className="hub__ring-inner" />
              {!still && (
                <g className="hub__pulses">
                  <circle cx="100" cy="2" r="2.4" />
                  <circle cx="100" cy="198" r="2.4" />
                  <circle cx="2" cy="100" r="1.6" />
                </g>
              )}
            </svg>

            <motion.div className="hub__arch" initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ duration: 1.6, ease, delay: 0.45 }}>
              <AnimatePresence initial={false}>
                <motion.div key={i} className="hub__look" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
                  <img src={`/media/${look.model}.webp`} alt="" style={{ objectPosition: look.pos }} />
                  <motion.img
                    src={`/media/result-${look.k}.webp`}
                    alt=""
                    style={{ objectPosition: look.pos }}
                    initial={{ clipPath: still ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)' }}
                    animate={{ clipPath: 'inset(0 0 0% 0)' }}
                    transition={{ duration: 2, ease: sew, delay: i === 0 ? 1.9 : 1 }}
                  />
                  {!still && (
                    <motion.span
                      className="hub__seam"
                      initial={{ top: '0%', opacity: 0 }}
                      animate={{ top: '104%', opacity: [0, 1, 1, 0] }}
                      transition={{ top: { duration: 2, ease: sew, delay: i === 0 ? 1.9 : 1 }, opacity: { duration: 2, times: [0, 0.06, 0.9, 1], delay: i === 0 ? 1.9 : 1 } }}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {NODES.map((nd, n) => {
              const row = NODES.filter((x) => x.side === nd.side).indexOf(nd);
              return (
                <motion.div
                  key={nd.n}
                  className={`node node--${nd.side} node--r${row}${n === on ? ' is-on' : ''}${nd.live ? ' node--live' : ''}`}
                  initial={{ opacity: 0, x: nd.side === 'l' ? -24 : 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1.1, ease, delay: 0.9 + n * 0.1 }}
                >
                  <div className="node__head">
                    <span className="node__num">0{n + 1}</span>
                    <b>{nd.n}</b>
                    <span className={`node__tag${nd.live ? ' is-live' : ''}`}>{nd.live ? 'Live' : 'Soon'}</span>
                  </div>
                  <p className="node__sub">{nd.sub}</p>
                  <div className="node__body">{nd.body}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      <div className="hero__facts">
        <div className="wrap">
          <ul>
            {FACTS.map(([b, s], n) => (
              <motion.li key={b} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 1.2 + n * 0.08 }}>
                <b>{b}</b><span>{s}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
