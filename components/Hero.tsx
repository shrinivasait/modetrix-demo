'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Arrow, DEMO } from './ui';

const ease = [0.22, 1, 0.36, 1] as const;
const sew = [0.65, 0, 0.35, 1] as const;
const HOLD = 5600;

// each look: the model's own photo, the product photo, and the Studio result
const LOOKS = [
  { k: 'racing', model: 'model-racing', name: 'racing suit', pos: '50% 18%' },
  { k: 'gown', model: 'model-m3', name: 'ruffled ball gown', pos: '50% 16%' },
  { k: 'blazer', model: 'model-blazer', name: 'tailored blazer', pos: '50% 14%' },
  { k: 'rose', model: 'model-m3', name: 'rose-trim dress', pos: '50% 16%' },
  { k: 'set', model: 'model-set', name: 'two-piece set', pos: '50% 20%' },
  { k: 'cutout', model: 'model-m3', name: 'cut-out mini dress', pos: '50% 16%' },
];

const FACTS = [
  ['6 products', 'From design to doorstep'],
  ['Studio', 'AI photoshoots, available now'],
  ['Minutes', 'Not weeks, for a catalogue image'],
  ['3:4', 'Marketplace-ready images'],
];

export default function Hero() {
  const [i, setI] = useState(0);
  const [still, setStill] = useState(false);
  const look = LOOKS[i];

  useEffect(() => {
    setStill(matchMedia('(prefers-reduced-motion: reduce)').matches);
    LOOKS.forEach((l) => ['/media/' + l.model, '/media/result-' + l.k, '/media/product-' + l.k].forEach((u) => { new Image().src = u + '.webp'; }));
  }, []);
  useEffect(() => {
    if (still) return;
    const t = setTimeout(() => setI((n) => (n + 1) % LOOKS.length), HOLD);
    return () => clearTimeout(t);
  }, [i, still]);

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
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }}>Intelligence for fashion</motion.p>
          <h1 id="hero-h" aria-label="MODETRIX: the AI platform for fashion retail.">
            <span aria-hidden="true">
              {line('The AI platform', 0)}
              {line('for fashion', 1)}
              {line('retail.', 2, true)}
            </span>
          </h1>
          <motion.p className="hero__lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.8 }}>
            MODETRIX brings AI to every step of fashion retail, from design to doorstep. It starts with Studio: on-model catalogue images from a single product photo.
          </motion.p>
          <motion.div className="hero__cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.95 }}>
            <a className="btn btn--gold btn--lg" href={DEMO}>Book a demo<Arrow /></a>
            <a className="btn btn--ghost btn--lg" href="#platform">See the products</a>
          </motion.div>
        </div>

        <div className="atelier">
          <motion.div className="atelier__frame" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.6, ease, delay: 0.35 }}>
            <svg className="atelier__ring" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="98" />
              <circle cx="100" cy="100" r="88" className="atelier__ring-inner" />
            </svg>
            <motion.div
              className="atelier__arch"
              role="img"
              aria-label={`A model photo dressed by MODETRIX Studio in a ${look.name}`}
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              animate={{ clipPath: 'inset(0% 0 0 0)' }}
              transition={{ duration: 1.6, ease, delay: 0.45 }}
            >
              <AnimatePresence initial={false}>
                <motion.div key={i} className="atelier__look" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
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
                      className="atelier__seam"
                      initial={{ top: '0%', opacity: 0 }}
                      animate={{ top: '100%', opacity: [0, 1, 1, 0] }}
                      transition={{ top: { duration: 2, ease: sew, delay: i === 0 ? 1.9 : 1 }, opacity: { duration: 2, times: [0, 0.06, 0.9, 1], delay: i === 0 ? 1.9 : 1 } }}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>

            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={'p' + i}
                className="atelier__product"
                aria-hidden="true"
                initial={{ opacity: 0, x: -50, y: 20, rotate: -16, scale: 0.88 }}
                animate={{ opacity: 1, x: 0, y: 0, rotate: -7, scale: 1 }}
                exit={{ opacity: 0, x: 40, rotate: 2, scale: 0.9 }}
                transition={{ duration: 0.9, ease, delay: i === 0 ? 1.1 : 0.1 }}
              >
                <img src={`/media/product-${look.k}.webp`} alt="" />
              </motion.div>
            </AnimatePresence>

            <div className="atelier__rail">
            <motion.div className="atelier__rail-in" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, ease, delay: 1.2 }}>
              {LOOKS.map((l, n) => (
                <button
                  key={l.k}
                  type="button"
                  className={`atelier__thumb${n === i ? ' is-on' : ''}`}
                  aria-label={`Show the ${l.name}`}
                  aria-pressed={n === i}
                  onClick={() => setI(n)}
                >
                  <img src={`/media/thumb-${l.k}.webp`} alt="" />
                  {n === i && !still && <i key={i} className="atelier__tick" style={{ animationDuration: `${HOLD}ms` }} />}
                </button>
              ))}
            </motion.div>
            </div>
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
