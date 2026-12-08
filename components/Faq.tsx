'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Reveal, SplitWords } from './ui';

const QA = [
  ['What is MODETRIX?', 'An AI platform for fashion retail. Six products cover the chain from design to doorstep: Studio, Fit, Style, Size, Insights and Design.'],
  ['Which products can we use today?', 'MODETRIX Studio, our AI photoshoot product, is available now. Fit, Style, Size, Insights and Design are coming soon; book a demo to hear first.'],
  ['Which garments does Studio photograph?', 'Tops, bottoms, dresses, sets, innerwear, swimwear and outerwear, up to three layers in one look. Bags, eyewear, hats and shoes stay as photographed.'],
  ['Are the images ready for marketplaces?', 'Yes. Every look comes in the 3:4, 1500 × 2000 format that Myntra, Flipkart, Ajio and most marketplaces ask for.'],
  ['Are our unreleased designs kept private?', 'Yes. Your product photos and designs are used only to make your images, and never shared or published.'],
  ['Which models can we use?', 'Pick any model from the MODETRIX model library, ready to use from day one. If you need a different look for your brand, we will help you create a new model, or you can use photos of your own adult models who have agreed to AI-generated images.'],
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section" id="questions" aria-labelledby="questions-h">
      <div className="wrap faq">
        <div style={{ display: 'grid', gap: 20, alignContent: 'start' }}>
          <SplitWords id="questions-h" as="h2" className="h2" text="Before you book." italic={['book.']} />
          <Reveal><p className="lead">Anything else? <a className="link-u" style={{ color: 'var(--ink)' }} href="mailto:hello@modetrix.example?subject=Question%20about%20MODETRIX">Email us a question</a></p></Reveal>
        </div>
        <div className="faq__list">
          {QA.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div className={`faq__item${isOpen ? ' is-open' : ''}`} key={q}>
                <h3 style={{ margin: 0 }}>
                  <button className="faq__q" type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    {q}<span className="faq__icon" aria-hidden="true" />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`faq-${i}`} className="faq__a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                      <p>{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
