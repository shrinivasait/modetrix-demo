'use client';
import { motion } from 'motion/react';
import SoonPreview from './SoonPreview';
import { SOON, type SoonSlug } from './soon';
import { Arrow, Reveal } from './ui';

const ease = [0.22, 1, 0.36, 1] as const;

export default function ComingSoon({ slug }: { slug: SoonSlug }) {
  const p = SOON[slug];
  const mail = `mailto:hello@modetrix.example?subject=${encodeURIComponent(`Tell me when MODETRIX ${p.n} opens`)}`;
  return (
    <section className="ph soon" id="top" aria-labelledby="hero-h">
      <div className="wrap ph__grid">
        <motion.div className="ph__copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.15 }}>
          <p className="ph__name">MODETRIX {p.n}<span className="soon__tag">Coming soon</span></p>
          <h1 id="hero-h" className="ph__h1">{p.h} <em>{p.em}</em></h1>
          <p className="lead">{p.d}</p>
          <div className="hero__cta">
            <a className="btn btn--gold btn--lg" href={mail}>Tell me when it opens<Arrow /></a>
            <a className="btn btn--ghost btn--lg" href="#ready">See what is ready</a>
          </div>
        </motion.div>
        <motion.div className="soon__stage" aria-hidden="true" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.3, ease, delay: 0.3 }}><SoonPreview slug={slug} /></motion.div>
      </div>
      <div className="wrap soon__will">
        <h2 className="sr-only">What {p.n} will do</h2>
        {p.will.map(([t, d], i) => <Reveal key={t} delay={i * 0.08}><h3>{t}</h3><p>{d}</p></Reveal>)}
      </div>
    </section>
  );
}
