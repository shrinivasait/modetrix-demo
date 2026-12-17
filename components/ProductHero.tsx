'use client';
import { motion } from 'motion/react';
import { Arrow, DEMO } from './ui';

const ease = [0.22, 1, 0.36, 1] as const;
type Props = { name: string; title: string; accent: string; lead: string; more: [string, string]; before?: string; after: string; altAfter: string; card: string; altCard: string; kind: 'photo' | 'page' };

/** Opening of a live product page: what goes in, laid over what comes out. */
export default function ProductHero({ name, title, accent, lead, more, before, after, altAfter, card, altCard, kind }: Props) {
  return (
    <section className="ph" id="top" aria-labelledby="hero-h">
      <div className="wrap ph__grid">
        <motion.div className="ph__copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.15 }}>
          <p className="ph__name">MODETRIX {name}</p>
          <h1 id="hero-h" className="ph__h1">{title} <em>{accent}</em></h1>
          <p className="lead">{lead}</p>
          <div className="hero__cta">
            <a className="btn btn--gold btn--lg" href={`${DEMO}?about=${name.toLowerCase()}`}>Book a demo<Arrow /></a>
            <a className="btn btn--ghost btn--lg" href={more[1]}>{more[0]}</a>
          </div>
        </motion.div>
        <div className={`ph__art ph__art--${kind}`}>
          <div className="ph__main">
            {before && <img src={before} alt="" />}
            <img className="ph__after" src={after} alt={altAfter} />
            <span className="ph__seam" aria-hidden="true" />
          </div>
          <motion.div className="ph__card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.35 }}>
            <img src={card} alt={altCard} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
