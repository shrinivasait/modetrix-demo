'use client';
import { motion } from 'motion/react';
import { useEffect, useState, type ReactNode } from 'react';
import { Arrow, DEMO } from './ui';

const ease = [0.22, 1, 0.36, 1] as const;
const sew = [0.65, 0, 0.35, 1] as const;
const STEP = 4800;

type Panel = { n: string; line: string; img: string; pos: string; live?: boolean; before?: string; ui: ReactNode };

const PANELS: Panel[] = [
  {
    n: 'Design', line: 'From first sketch to a ready pattern.', img: 'product-gown', pos: '50% 35%',
    ui: (
      <div className="node__design">
        <img src="/media/product-gown.webp" alt="" />
        <svg viewBox="0 0 120 44" aria-hidden="true"><path d="M6 40 12 6h22l6 34Z" /><path d="M48 40 56 4h18l10 36Z" /><path d="M92 40c0-18 4-30 12-34 8 4 12 16 12 34Z" /></svg>
      </div>
    ),
  },
  {
    n: 'Insights', line: 'Know what will sell before you make it.', img: 'result-gown', pos: '50% 20%',
    ui: <div className="node__bars" aria-hidden="true">{[30, 42, 36, 52, 48, 66, 74, 92].map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 0.12}s` }} />)}</div>,
  },
  {
    n: 'Studio', line: 'On-model photos from one product photo.', img: 'result-racing', before: 'model-racing', pos: '50% 18%', live: true,
    ui: (
      <div className="node__studio">
        <img className="is-flat" src="/media/product-racing.webp" alt="" />
        <span className="node__arrow" aria-hidden="true" />
        <img src="/media/result-racing.webp" alt="" />
        <img src="/media/result-cutout.webp" alt="" />
        <img src="/media/result-blazer.webp" alt="" />
      </div>
    ),
  },
  {
    n: 'Fit', line: 'Shoppers try it on before they buy.', img: 'result-tee', pos: '50% 18%',
    ui: <div className="node__fit"><img src="/media/model-knit.webp" alt="" /><span className="node__pill">Try it on</span></div>,
  },
  {
    n: 'Size', line: 'The right size first time, fewer returns.', img: 'result-blazer', pos: '50% 16%',
    ui: <div className="node__size" aria-hidden="true">{['XS', 'S', 'M', 'L', 'XL'].map((s) => <i key={s} className={s === 'M' ? 'is-on' : ''}>{s}</i>)}</div>,
  },
  {
    n: 'Style', line: 'Complete looks that lift every basket.', img: 'result-rose', pos: '50% 18%',
    ui: <div className="node__style">{['blazer', 'set', 'tee', 'cutout'].map((t) => <img key={t} src={`/media/thumb-${t}.webp`} alt="" />)}<span className="node__plus" aria-hidden="true">+</span></div>,
  },
];

export default function HeroEditorial() {
  const [on, setOn] = useState(2);
  const [hold, setHold] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => { setStill(matchMedia('(prefers-reduced-motion: reduce)').matches); }, []);
  useEffect(() => {
    if (still || hold) return;
    const t = setTimeout(() => setOn((n) => (n + 1) % PANELS.length), STEP);
    return () => clearTimeout(t);
  }, [on, hold, still]);

  const line = (text: string, n: number, italic = false) => (
    <span className="split__w" style={{ display: 'block' }}>
      <motion.span className="split__i" initial={{ y: '110%' }} animate={{ y: '0%' }} transition={{ duration: 1.3, ease, delay: 0.25 + n * 0.12 }}>
        {italic ? <em>{text}</em> : text}
      </motion.span>
    </span>
  );

  return (
    <section className="ed" id="top" aria-labelledby="hero-h">
      <div className="wrap ed__inner">
        <div className="ed__head">
          <div>
            <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.15 }}>Intelligence for fashion</motion.p>
            <h1 id="hero-h" className="ed__h1" aria-label="MODETRIX: the AI platform for fashion retail.">
              <span aria-hidden="true">
                {line('The AI platform for', 0)}
                {line('fashion retail.', 1, true)}
              </span>
            </h1>
          </div>
          <motion.div className="ed__side" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.7 }}>
            <p>Six AI products for every step of a garment&rsquo;s life, from the first sketch to the shopper&rsquo;s doorstep. Studio is live today.</p>
            <div className="hero__cta">
              <a className="btn btn--gold btn--lg" href={DEMO}>Book a demo<Arrow /></a>
              <a className="btn btn--ghost btn--lg" href="#platform">See the products</a>
            </div>
          </motion.div>
        </div>

        <div className="ed__strip" onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
          {PANELS.map((p, i) => {
            const open = i === on;
            return (
              <motion.button
                key={p.n}
                type="button"
                className={`ed__panel${open ? ' is-open' : ''}`}
                aria-pressed={open}
                aria-label={`MODETRIX ${p.n}: ${p.line}${p.live ? ' Available now.' : ' Coming soon.'}`}
                onMouseEnter={() => { setOn(i); setHold(true); }}
                onClick={() => setOn(i)}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease, delay: 0.5 + i * 0.08 }}
              >
                <span className="ed__media" aria-hidden="true">
                  {p.before && <img src={`/media/${p.before}.webp`} alt="" style={{ objectPosition: p.pos }} />}
                  <motion.img
                    key={open ? 'on' : 'off'}
                    src={`/media/${p.img}.webp`}
                    alt=""
                    style={{ objectPosition: p.pos }}
                    initial={p.before && open && !still ? { clipPath: 'inset(0 0 100% 0)' } : false}
                    animate={{ clipPath: 'inset(0 0 0% 0)' }}
                    transition={{ duration: 1.8, ease: sew, delay: 0.5 }}
                  />
                  {p.before && open && !still && (
                    <motion.i className="ed__seam" initial={{ top: '0%', opacity: 0 }} animate={{ top: '104%', opacity: [0, 1, 1, 0] }} transition={{ top: { duration: 1.8, ease: sew, delay: 0.5 }, opacity: { duration: 1.8, times: [0, 0.06, 0.9, 1], delay: 0.5 } }} />
                  )}
                </span>
                <span className="ed__shade" aria-hidden="true" />
                <span className="ed__fold" aria-hidden="true"><small>0{i + 1}</small>{p.n}</span>
                <span className="ed__open" aria-hidden="true">
                  <span className="ed__ui">{p.ui}</span>
                  <span className="ed__name">
                    <small>0{i + 1} · {p.live ? <b className="ed__live">Live</b> : 'Coming soon'}</small>
                    <span className="ed__title">{p.n}</span>
                    <span className="ed__line">{p.line}</span>
                  </span>
                </span>
                {open && !still && !hold && <i key={on} className="ed__tick" style={{ animationDuration: `${STEP}ms` }} aria-hidden="true" />}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
