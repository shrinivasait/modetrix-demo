'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    let id = 0;
    const raf = (t: number) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href*="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute('href') || '';
      const at = href.indexOf('#');
      if (at > 0 && href.slice(0, at) !== location.pathname) return; // a section on another page
      const hash = href.slice(at);
      const el = hash.length > 1 ? document.querySelector(hash) : null;
      if (!el && hash !== '#top') return;
      e.preventDefault();
      lenis.scrollTo(hash === '#top' ? 0 : (el as HTMLElement), { offset: 0, duration: 1.4 });
    };
    document.addEventListener('click', onClick);
    return () => { cancelAnimationFrame(id); lenis.destroy(); document.removeEventListener('click', onClick); };
  }, []);
  return null;
}
