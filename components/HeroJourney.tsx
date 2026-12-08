'use client';
import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import { Arrow, DEMO } from './ui';

const JourneyScene = dynamic(() => import('./JourneyScene'), { ssr: false });
const ease = [0.22, 1, 0.36, 1] as const;

export default function HeroJourney() {
  const line = (text: string, n: number, italic = false) => (
    <span className="split__w" style={{ display: 'block' }}>
      <motion.span className="split__i" initial={{ y: '110%' }} animate={{ y: '0%' }} transition={{ duration: 1.3, ease, delay: 0.3 + n * 0.12 }}>
        {italic ? <em>{text}</em> : text}
      </motion.span>
    </span>
  );
  return (
    <section className="jr" id="top" aria-labelledby="hero-h">
      <motion.div
        className="jr__canvas"
        role="img"
        aria-label="One garment travels through the six MODETRIX products: Design, Insights, Studio, where it is photographed on a model, then Fit, Size and Style"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.8, delay: 0.3 }}
      >
        <JourneyScene />
      </motion.div>
      <div className="jr__veil" />
      <div className="wrap jr__inner">
        <div className="jr__copy">
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }}>One garment, six products</motion.p>
          <h1 id="hero-h" aria-label="MODETRIX: the AI platform for fashion retail.">
            <span aria-hidden="true">
              {line('The AI platform', 0)}
              {line('for fashion', 1)}
              {line('retail.', 2, true)}
            </span>
          </h1>
          <motion.p className="hero__lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.8 }}>
            Follow a garment from first sketch to the shopper&rsquo;s doorstep. MODETRIX designs it, forecasts it, photographs it, then helps every shopper try it on, size it and style it.
          </motion.p>
          <motion.div className="hero__cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.95 }}>
            <a className="btn btn--gold btn--lg" href={DEMO}>Book a demo<Arrow /></a>
            <a className="btn btn--ghost btn--lg" href="#platform">See the products</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
