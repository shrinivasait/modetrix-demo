'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Arrow, DEMO, StitchX } from './ui';

const LINKS = [
  ['Platform', '#platform'],
  ['Studio', '#how'],
  ['Catalogue', '#catalogue'],
  ['Who it is for', '#who'],
  ['Film', '#film'],
  ['Questions', '#questions'],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <>
      <motion.header
        className={`nav${scrolled || open ? ' is-scrolled' : ''}`}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      >
        <div className="wrap nav__bar">
          <a className="logo" href="#top" aria-label="MODETRIX, back to the top">MODETRI<StitchX className="logo__x" draw /></a>
          <nav className="nav__links" aria-label="Main">
            {LINKS.map(([l, h]) => <a key={h} href={h}>{l}</a>)}
          </nav>
          <div className="nav__actions">
            <a className="btn btn--gold" href={DEMO}>Book a demo<Arrow /></a>
            <button className="nav__toggle" type="button" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d={open ? 'M4 4l10 10M14 4 4 14' : 'M2 6h14M2 12h14'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.nav className="nav__sheet" aria-label="Menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={() => setOpen(false)}>
            {LINKS.map(([l, h], i) => (
              <motion.a key={h} href={h} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.05 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>{l}</motion.a>
            ))}
            <a className="btn btn--gold btn--lg" href={DEMO}>Book a demo<Arrow /></a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
