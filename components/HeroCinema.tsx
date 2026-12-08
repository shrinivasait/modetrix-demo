'use client';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Arrow, DEMO } from './ui';
import { PRODUCTS } from './products';

const ease = [0.22, 1, 0.36, 1] as const;
const PHOTOS = [
  'result-racing', 'model-m3', 'result-gown', 'result-blazer', 'model-knit', 'result-rose',
  'result-set', 'model-racing', 'result-cutout', 'result-tee', 'model-blazer', 'result-puff',
];
const ROWS = [0, 1, 2].map((r) => ({ imgs: Array.from({ length: 9 }, (_, k) => PHOTOS[(r * 4 + k) % PHOTOS.length]), dur: 90 + r * 18, rev: r === 1 }));
// the thread the six products sit on (viewBox 1440 x 260, stretched to the width)
const PATH = 'M-40 190 C 200 120, 360 230, 600 160 S 1000 70, 1200 130 S 1400 200, 1500 150';
const AT = [0.1, 0.25, 0.41, 0.57, 0.73, 0.88];

export default function HeroCinema() {
  const pathRef = useRef<SVGPathElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [pts, setPts] = useState<{ x: number; y: number }[]>([]);
  const [paused, setPaused] = useState(false);
  const [on, setOn] = useState(2);

  useEffect(() => {
    document.documentElement.classList.add('hero-dark');
    return () => document.documentElement.classList.remove('hero-dark');
  }, []);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
    const place = () => {
      const p = pathRef.current, b = boxRef.current;
      if (!p || !b) return;
      const len = p.getTotalLength();
      const sx = b.clientWidth / 1440;
      setPts(AT.map((a) => { const q = p.getPointAtLength(len * a); return { x: q.x * sx, y: q.y }; }));
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, []);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setOn((n) => (n + 1) % PRODUCTS.length), 2400);
    return () => clearInterval(t);
  }, [paused]);

  const line = (text: string, n: number, italic = false) => (
    <span className="split__w" style={{ display: 'block' }}>
      <motion.span className="split__i" initial={{ y: '110%' }} animate={{ y: '0%' }} transition={{ duration: 1.4, ease, delay: 0.5 + n * 0.14 }}>
        {italic ? <em>{text}</em> : text}
      </motion.span>
    </span>
  );

  return (
    <section className={`cine dark${paused ? ' is-paused' : ''}`} id="top" aria-labelledby="hero-h">
      <motion.div className="cine__wall" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2.4 }}>
        {ROWS.map((r, i) => (
          <div className="cine__row" key={i}>
            <div className={`cine__track${r.rev ? ' cine__track--rev' : ''}`} style={{ animationDuration: `${r.dur}s` }}>
              {[...r.imgs, ...r.imgs].map((p, k) => <img key={k} src={`/media/${p}.webp`} alt="" loading={k < 5 ? 'eager' : 'lazy'} />)}
            </div>
          </div>
        ))}
      </motion.div>
      <div className="cine__grade" />

      <div className="wrap cine__inner">
        <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.3 }}>Intelligence for fashion</motion.p>
        <h1 id="hero-h" className="cine__h1" aria-label="MODETRIX: the AI platform for fashion retail.">
          <span aria-hidden="true">
            {line('The AI platform', 0)}
            {line('for fashion retail.', 1, true)}
          </span>
        </h1>
        <motion.p className="cine__lead" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease, delay: 1 }}>
          Six AI products on one thread, from the first sketch to the shopper&rsquo;s doorstep. Studio, our AI photoshoot, is live today.
        </motion.p>
        <motion.div className="hero__cta" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease, delay: 1.15 }}>
          <a className="btn btn--gold btn--lg" href={DEMO}>Book a demo<Arrow /></a>
          <a className="btn btn--ghost btn--lg" href="#film">Watch the film</a>
        </motion.div>
      </div>

      <div className="cine__thread" ref={boxRef}>
        <svg viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <filter id="cine-glow" x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation="4" /></filter>
          </defs>
          <motion.path d={PATH} className="cine__glow" filter="url(#cine-glow)" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.6, ease, delay: 0.9 }} />
          <motion.path ref={pathRef} d={PATH} className="cine__line" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.6, ease, delay: 0.9 }} />
          <path d={PATH} className="cine__dash" />
          {!paused && (
            <circle r="5" className="cine__pulse">
              <animateMotion dur="7s" repeatCount="indefinite" path={PATH} />
            </circle>
          )}
        </svg>
        <ul className="cine__stops">
          {PRODUCTS.map((p, i) => (
            <motion.li
              key={p.n}
              className={`cine__stop${i === on ? ' is-on' : ''}${'live' in p ? ' is-live' : ''}`}
              style={pts[i] ? { left: pts[i].x, top: pts[i].y } : { opacity: 0 }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={pts[i] ? { opacity: 1, scale: 1 } : undefined}
              transition={{ duration: 0.8, ease, delay: 1.3 + i * 0.18 }}
            >
              <a href="#platform" onMouseEnter={() => setOn(i)}>
                <i aria-hidden="true" />
                <span><b>{p.n}</b><small>{'live' in p ? 'Live now' : p.sub}</small></span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>

      <button className="lb__pause cine__pause" type="button" aria-pressed={paused} aria-label={paused ? 'Play the moving photos' : 'Pause the moving photos'} onClick={() => setPaused((p) => !p)}>
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="currentColor">
          {paused ? <path d="M3 1.5v11l9-5.5z" /> : <path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" />}
        </svg>
      </button>
    </section>
  );
}
