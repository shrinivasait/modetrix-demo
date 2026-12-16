'use client';
import { motion } from 'motion/react';
import { Arrow, Reveal, SplitWords } from './ui';

const ROWS = [
  { t: 'A sketch is hard to sell.', d: 'Buyers cannot judge cloth from a pencil line, so teams sew samples just to show an idea.', a: 'See the garment before any cloth is cut.', p: [['Design', 'design']] },
  { t: 'Ranges are bought on instinct.', d: 'Orders go in months ahead. The colours nobody wanted end up marked down.', a: 'Know what will sell before you make it.', p: [['Insights', 'insights']] },
  { t: 'Every new style needs a shoot.', d: 'A model, a photographer and a studio day, then all of it again for the next drop.', a: 'Photograph the range from product photos.', p: [['Studio', 'studio']] },
  { t: 'Shoppers have to guess.', d: 'They cannot try it on, so they order two sizes and send one back, or leave without buying.', a: 'Let them see it, size it and style it.', p: [['Fit', 'fit'], ['Size', 'size'], ['Style', 'style']] },
];

export default function Problem() {
  return (
    <section className="section" id="why" aria-labelledby="why-h">
      <div className="wrap">
        <div className="section-head section-head--split">
          <SplitWords id="why-h" as="h2" className="h2" text="Fashion loses money between the steps." italic={['between', 'the', 'steps.']} />
          <Reveal><p className="lead">A garment passes from designer to sample room, photographer, buyer and store. Each hand-off costs a sample, a shoot or a return. MODETRIX is built to close those gaps.</p></Reveal>
        </div>
        <ul className="gap">
          {ROWS.map((r) => (
            <motion.li className="gap__row" key={r.t} initial="off" whileInView="on" viewport={{ once: true, amount: 0.4 }}>
              <h3>{r.t}</h3>
              <p>{r.d}</p>
              <motion.span className="gap__seam" aria-hidden="true" variants={{ off: { clipPath: 'inset(0 0 100% 0)' }, on: { clipPath: 'inset(0 0 0% 0)' } }} transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }} />
              <div className="gap__fix">
                <b>{r.a}</b>
                <span>{r.p.map(([n, s]) => <a key={s} className="gap__link" href={`/${s}/`}>{n}<Arrow /></a>)}</span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
