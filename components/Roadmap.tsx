'use client';
import { motion } from 'motion/react';
import { SplitWords, Reveal } from './ui';

const ITEMS = [
  { n: 'Studio', stage: 'Photograph', d: 'AI on-model photoshoots from a product photo. No model, photographer or studio.', who: 'Brands and sellers', live: true, href: '#how' },
  { n: 'Fit', stage: 'Try on', d: 'Virtual try-on, so shoppers see a piece on themselves before they buy.', who: 'E-commerce stores' },
  { n: 'Style', stage: 'Recommend', d: 'An AI stylist that builds complete looks and suggests what goes with what.', who: 'Shoppers and retailers' },
  { n: 'Size', stage: 'Fit right', d: 'Size and fit prediction that steers each shopper to the right size and cuts returns.', who: 'E-commerce' },
  { n: 'Insights', stage: 'Plan', d: 'Trend forecasting with demand and inventory analytics, so you make more of what sells.', who: 'Merchandisers and buyers' },
  { n: 'Design', stage: 'Create', d: 'AI-assisted garment and pattern design, from first idea to a ready pattern.', who: 'Designers and manufacturers' },
];

export default function Roadmap() {
  return (
    <section className="section" id="platform" aria-labelledby="platform-h" style={{ background: 'var(--bg-2)' }}>
      <div className="wrap">
        <div className="section-head section-head--split">
          <div style={{ display: 'grid', gap: 20 }}>
            <p className="eyebrow">The MODETRIX platform</p>
            <SplitWords id="platform-h" as="h2" className="h2" text="Six products, design to doorstep." italic={['doorstep.']} />
          </div>
          <Reveal><p className="lead">One AI platform across the fashion retail chain. We start with Studio, AI photoshoots that pay off from the first image, and grow into try-on, styling, sizing, planning and design.</p></Reveal>
        </div>
        <div className="road">
          {ITEMS.map((it, i) => {
            const Tag = it.href ? motion.a : motion.div;
            return (
              <Tag
                key={it.n}
                {...(it.href ? { href: it.href } : {})}
                className={`road__item${it.live ? ' road__item--live' : ''}`}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 1, delay: i * 0.08 }}
                onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
                }}
              >
                <div className="road__top">
                  <span className="road__stage">0{i + 1} · {it.stage}</span>
                  <span className="road__status">{it.live ? 'Available now' : 'Coming soon'}</span>
                </div>
                <div>
                  <h3 className="road__name"><small>MODETRIX</small>{it.n}</h3>
                  <p style={{ marginTop: 14 }}>{it.d}</p>
                  <p className="road__for">For {it.who.toLowerCase()}</p>
                </div>
              </Tag>
            );
          })}
        </div>
      </div>
    </section>
  );
}
