'use client';
import { motion } from 'motion/react';
import { Reveal, SplitWords } from './ui';

const LOOKS = [
  { src: '/media/model-m3.webp', name: 'Original photo', note: 'T-shirt and jeans', alt: 'The original model photo: a white T-shirt and wide blue jeans', orig: true },
  { src: '/media/result-cutout.webp', name: 'Cut-out mini dress', note: 'Silver piping', alt: 'The same model in a black cut-out mini dress with silver piping and long split sleeves' },
  { src: '/media/result-rose.webp', name: 'Rose-trim dress', note: 'Pale pink', alt: 'The same model in a pale pink dress with rose trim on the straps and a bow at the waist' },
  { src: '/media/result-gown.webp', name: 'Ruffled ball gown', note: 'Floral organza', alt: 'The same model in an orange ruffled ball gown with floral embroidery' },
];

export default function Catalogue() {
  return (
    <section className="section cream" id="catalogue" aria-labelledby="catalogue-h">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div style={{ display: 'grid', gap: 20 }}>
            <p className="eyebrow">One photo, endless looks</p>
            <SplitWords id="catalogue-h" as="h2" className="h2" text="One model photo, a whole catalogue." italic={['catalogue']} />
          </div>
          <Reveal><p className="lead">The same person and the same pose, in a cut-out mini dress, a rose-trim dress and a ruffled ball gown. No new shoot for any of them.</p></Reveal>
        </div>
        <div className="looks">
          {LOOKS.map((l, i) => (
            <motion.figure
              key={l.src}
              className={`look${l.orig ? ' look--orig' : ''}`}
              style={{ margin: 0 }}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
            >
              <motion.div
                className="look__frame"
                initial={{ clipPath: 'inset(100% 0 0 0)' }}
                whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.12 }}
              >
                <img src={l.src} alt={l.alt} loading="lazy" />
              </motion.div>
              <figcaption className="look__name"><span>{l.name}</span><span>{l.note}</span></figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
