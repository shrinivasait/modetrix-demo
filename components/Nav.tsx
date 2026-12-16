'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Arrow, DEMO, StitchX } from './ui';
import { PRODUCTS } from './products';

const LINKS = [
  ['Why MODETRIX', '/#why'],
  ['Who it is for', '/#who'],
  ['Questions', '/#questions'],
];
const ORDERED = [...PRODUCTS].sort((a, b) => Number('live' in b) - Number('live' in a));

export default function Nav({ current }: { current?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!menu && !open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (menu) btn.current?.focus();
      setMenu(false); setOpen(false);
    };
    const away = (e: PointerEvent) => { if (!wrap.current?.contains(e.target as Node)) setMenu(false); };
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', away);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', away); };
  }, [menu, open]);

  return (
    <>
      <motion.header
        className={`nav${scrolled || open ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      >
        <div className="wrap nav__bar">
          <a className="logo" href="/" aria-label="MODETRIX, home">MODETRI<StitchX className="logo__x" draw /></a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__drop" ref={wrap} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false); }}>
              <button ref={btn} type="button" className="nav__dropbtn" aria-expanded={menu} aria-controls="nav-products" onClick={() => setMenu((m) => !m)}>
                Products
                <svg viewBox="0 0 10 6" aria-hidden="true"><path d="m1 1 4 4 4-4" /></svg>
              </button>
              <div id="nav-products" className={`nav__menu${menu ? ' is-open' : ''}`}>
                {ORDERED.map((p) => (
                  <a key={p.slug} href={`/${p.slug}/`} aria-current={current === p.slug ? 'page' : undefined}>
                    <b>{p.n}</b><span>{p.sub}</span>
                    <em className={'live' in p ? 'is-live' : ''}>{'live' in p ? 'Available now' : 'Coming soon'}</em>
                  </a>
                ))}
              </div>
            </div>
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
            <div className="nav__products">
              {ORDERED.map((p) => (
                <a key={p.slug} href={`/${p.slug}/`} aria-current={current === p.slug ? 'page' : undefined}>{p.n}<small>{'live' in p ? 'Available now' : 'Coming soon'}</small></a>
              ))}
            </div>
            <div className="nav__more">{LINKS.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</div>
            <a className="btn btn--gold btn--lg" href={DEMO}>Book a demo<Arrow /></a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
