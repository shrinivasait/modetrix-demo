'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Arrow, DEMO } from './ui';
import { PRODUCTS } from './products';

const ease = [0.22, 1, 0.36, 1] as const;
const PHOTOS = [
  'result-racing', 'result-gown', 'result-blazer', 'result-rose', 'result-set', 'result-cutout', 'result-tee', 'result-puff',
  'model-m3', 'model-blazer', 'model-knit', 'model-racing', 'model-set',
];
// seven columns, each its own order, speed and direction
const COLS = Array.from({ length: 7 }, (_, c) => ({
  imgs: Array.from({ length: 5 }, (_, k) => PHOTOS[(c * 3 + k * 2) % PHOTOS.length]),
  dur: 46 + ((c * 7) % 5) * 6,
  up: c % 2 === 0,
}));

export default function HeroLookbook() {
  const [w, setW] = useState(2);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const s = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setStill(s);
    if (s) setPaused(true);
  }, []);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setW((n) => (n + 1) % PRODUCTS.length), 2200);
    return () => clearInterval(t);
  }, [paused]);

  const word = PRODUCTS[w].verb;
  const line = (text: string, n: number, italic = false) => (
    <span className="split__w" style={{ display: 'block' }}>
      <motion.span className="split__i" initial={{ y: '110%' }} animate={{ y: '0%' }} transition={{ duration: 1.3, ease, delay: 0.35 + n * 0.12 }}>
        {italic ? <em>{text}</em> : text}
      </motion.span>
    </span>
  );

  return (
    <section
      className={`lb${paused ? ' is-paused' : ''}`}
      id="top"
      ref={ref}
      aria-labelledby="hero-h"
      onPointerMove={(e) => {
        if (still || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        ref.current.style.setProperty('--px', String((e.clientX - r.left) / r.width - 0.5));
        ref.current.style.setProperty('--py', String((e.clientY - r.top) / r.height - 0.5));
      }}
    >
      <motion.div className="lb__wall" aria-hidden="true" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2, ease }}>
        {COLS.map((c, i) => (
          <div className="lb__col" key={i}>
            <div className={`lb__track${c.up ? '' : ' lb__track--down'}`} style={{ animationDuration: `${c.dur}s` }}>
              {[...c.imgs, ...c.imgs].map((p, k) => (
                <div className="lb__card" key={k}><img src={`/media/${p}.webp`} alt="" loading={k < 3 ? 'eager' : 'lazy'} /></div>
              ))}
            </div>
          </div>
        ))}
      </motion.div>
      <div className="lb__veil" />

      <div className="wrap lb__inner">
        <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }}>Intelligence for fashion</motion.p>
        <h1 id="hero-h" className="lb__h1" aria-label="MODETRIX: the AI platform for fashion retail.">
          <span aria-hidden="true">
            {line('The AI platform for', 0)}
            {line('fashion retail.', 1, true)}
          </span>
        </h1>
        <motion.p className="lb__rot" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.75 }}>
          <span>One platform to</span>
          <span className="lb__word" aria-live="off">
            <AnimatePresence mode="wait" initial={false}>
              <motion.em key={word} initial={{ y: '70%', opacity: 0 }} animate={{ y: '0%', opacity: 1 }} exit={{ y: '-70%', opacity: 0 }} transition={{ duration: 0.45, ease }}>
                {word}
              </motion.em>
            </AnimatePresence>
          </span>
          <span className="sr-only">design, forecast, photograph, try on, size and style</span>
        </motion.p>
        <motion.ul className="lb__pills" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.9 }}>
          {PRODUCTS.map((p, i) => (
            <li key={p.n}>
              <a href="#platform" className={`lb__pill${i === w ? ' is-on' : ''}${'live' in p ? ' is-live' : ''}`} onMouseEnter={() => setW(i)}>
                {'live' in p && <i aria-hidden="true" />}{p.n}
              </a>
            </li>
          ))}
        </motion.ul>
        <motion.div className="hero__cta lb__cta" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 1.05 }}>
          <a className="btn btn--gold btn--lg" href={DEMO}>Book a demo<Arrow /></a>
          <a className="btn btn--ghost btn--lg" href="#platform">See the products</a>
        </motion.div>
      </div>

      <button className="lb__pause" type="button" aria-pressed={paused} aria-label={paused ? 'Play the moving photos' : 'Pause the moving photos'} onClick={() => setPaused((p) => !p)}>
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="currentColor">
          {paused ? <path d="M3 1.5v11l9-5.5z" /> : <path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" />}
        </svg>
      </button>
    </section>
  );
}
