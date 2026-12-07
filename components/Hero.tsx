'use client';
import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import { Arrow, DEMO } from './ui';

const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false });
const ease = [0.22, 1, 0.36, 1] as const;

const FACTS = [
  ['6 products', 'From design to doorstep'],
  ['Studio', 'AI photoshoots, available now'],
  ['Minutes', 'Not weeks, for a catalogue image'],
  ['3:4', 'Marketplace-ready images'],
];

export default function Hero() {
  const line = (text: string, i: number, italic = false) => (
    <span className="split__w" style={{ display: 'block' }}>
      <motion.span className="split__i" initial={{ y: '110%' }} animate={{ y: '0%' }} transition={{ duration: 1.3, ease, delay: 0.35 + i * 0.12 }}>
        {italic ? <em>{text}</em> : text}
      </motion.span>
    </span>
  );
  return (
    <section className="hero" id="top" aria-labelledby="hero-h">
      <motion.div className="hero__canvas" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2.2, ease, delay: 0.2 }}>
        <HeroScene />
      </motion.div>
      <div className="hero__fade" />
      <div className="wrap hero__inner">
        <div className="hero__copy">
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 }}>Intelligence for fashion</motion.p>
          <h1 id="hero-h" aria-label="MODETRIX: the AI platform for fashion retail.">
            <span aria-hidden="true">
              {line('The AI platform', 0)}
              {line('for fashion', 1)}
              {line('retail.', 2, true)}
            </span>
          </h1>
          <motion.p className="hero__lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.9 }}>
            MODETRIX brings AI to every step of fashion retail, from design to doorstep. It starts with Studio: on-model catalogue images from a single product photo.
          </motion.p>
          <motion.div className="hero__cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 1.05 }}>
            <a className="btn btn--gold btn--lg" href={DEMO}>Book a demo<Arrow /></a>
            <a className="btn btn--ghost btn--lg" href="#platform">See the products</a>
          </motion.div>
        </div>
      </div>
      <div className="hero__facts">
        <div className="wrap">
          <ul>
            {FACTS.map(([b, s], i) => (
              <motion.li key={b} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 1.3 + i * 0.08 }}>
                <b>{b}</b><span>{s}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
