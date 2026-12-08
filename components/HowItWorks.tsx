'use client';
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useRef, useState } from 'react';

const STEPS = [
  ['Upload', 'A product photo, flat-lay or worn, and one photo of your model.'],
  ['Generate', 'Studio dresses the model in your exact garment, cut, trims and colour.'],
  ['Sell', 'A checked, marketplace-ready image, straight onto the listing.'],
];

function StepBar({ p, i }: { p: MotionValue<number>; i: number }) {
  const scaleX = useTransform(p, [i / 3, (i + 1) / 3], [0, 1]);
  return <motion.i className="how__bar" style={{ scaleX, right: 0 }} />;
}

export default function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(p, 'change', (v) => setActive(v < 0.33 ? 0 : v < 0.66 ? 1 : 2));

  // 1. the product photo arrives beside the model
  const prodX = useTransform(p, [0, 0.22], ['140%', '0%']);
  const prodR = useTransform(p, [0, 0.22], [14, -5]);
  const prodO = useTransform(p, [0, 0.12], [0, 1]);
  // 2. the garment is sewn on, top to bottom, behind a gold stitch
  const k = useTransform(p, [0.36, 0.62], [0, 100]);
  const clip = useTransform(k, (v) => `inset(0 0 ${100 - v}% 0)`);
  const seamTop = useTransform(k, (v) => `${v}%`);
  const seamO = useTransform(k, [0, 2, 98, 100], [0, 1, 1, 0]);
  // 3. it lands in a store listing
  const tileY = useTransform(p, [0.68, 0.86], [80, 0]);
  const tileO = useTransform(p, [0.68, 0.8], [0, 1]);
  const modelX = useTransform(p, [0.68, 0.86], ['0%', '-18%']);
  const prodFade = useTransform(p, [0.66, 0.76], [1, 0.15]);
  const prodOp = useTransform([prodO, prodFade], ([a, b]: number[]) => a * b);
  const chip1 = useTransform(p, [0.08, 0.16, 0.3, 0.36], [0, 1, 1, 0]);
  const chip2 = useTransform(p, [0.38, 0.44, 0.6, 0.66], [0, 1, 1, 0]);

  return (
    <section className="how" id="how" ref={ref} aria-labelledby="how-h">
      <div className="how__sticky">
        <div className="wrap how__grid">
          <div>
            <p className="eyebrow">MODETRIX Studio · Available now</p>
            <h2 id="how-h" className="h2" style={{ marginTop: 20, fontSize: 'clamp(38px, 4.2vw, 62px)' }}>Photoshoots, <em>without the shoot.</em></h2>
            <ol className="how__steps">
              {STEPS.map(([t, d], i) => (
                <li className="how__step" key={t} style={{ position: 'relative', opacity: active === i ? 1 : 0.38, transition: 'opacity .5s' }}>
                  <StepBar p={p} i={i} />
                  <span className="how__num">0{i + 1}</span>
                  <span className="how__title">{t}</span>
                  <span className="how__text">{d}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="how__stage" role="img" aria-label="A model photo and a racing suit product photo become one on-model image, which then appears as a store listing">
            <motion.div className="how__card how__model" style={{ x: modelX }}>
              <img src="/media/model-racing.webp" alt="" />
              <motion.div className="how__result" style={{ clipPath: clip }}>
                <img src="/media/result-racing.webp" alt="" />
              </motion.div>
              <motion.div className="how__seam" style={{ top: seamTop, opacity: seamO }} />
            </motion.div>
            <motion.div className="how__card how__product" style={{ x: prodX, rotate: prodR, opacity: prodOp }}>
              <img src="/media/product-racing.webp" alt="" />
            </motion.div>
            <motion.div className="how__tile" style={{ y: tileY, opacity: tileO }}>
              <img src="/media/market-racing.webp" alt="" />
              <b>Racing suit</b>
              <small>New in · On-model photo</small>
              <i>Add to bag</i>
            </motion.div>
            <motion.span className="how__chip" style={{ opacity: chip1, left: '2%', top: '40%' }}><i />Product photo</motion.span>
            <motion.span className="how__chip" style={{ opacity: chip2, right: '6%', top: '6%' }}><i />Generating the look</motion.span>
          </div>
        </div>
      </div>
    </section>
  );
}
