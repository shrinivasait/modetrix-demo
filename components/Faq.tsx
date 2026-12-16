'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { HOME_QA, type QA } from './faqs';
import { Reveal, SplitWords } from './ui';

export default function Faq({ items = HOME_QA }: { items?: QA }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="section" id="questions" aria-labelledby="questions-h">
      <div className="wrap faq">
        <div style={{ display: 'grid', gap: 20, alignContent: 'start' }}>
          <SplitWords id="questions-h" as="h2" className="h2" text="Before you book." italic={['book.']} />
          <Reveal><p className="lead">Anything else? <a className="link-u" style={{ color: 'var(--ink)' }} href="mailto:hello@modetrix.example?subject=Question%20about%20MODETRIX">Email us a question</a></p></Reveal>
        </div>
        <div className="faq__list">
          {items.map(([q, a], i) => {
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
