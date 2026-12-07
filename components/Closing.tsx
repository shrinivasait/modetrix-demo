'use client';
import dynamic from 'next/dynamic';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Arrow, DEMO, Reveal, SplitWords } from './ui';

const StitchScene = dynamic(() => import('./StitchScene'), { ssr: false });

export default function Closing() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  return (
    <footer className="close dark" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="close__head">
          <div style={{ display: 'grid', gap: 20 }}>
            <p className="eyebrow">Book a demo</p>
            <SplitWords id="close-h" as="h2" className="h2" text="See what MODETRIX can do for your brand." italic={['your', 'brand.']} />
            <Reveal><p className="lead">Bring a product photo and we will photograph it on a model with Studio, live, then walk you through what comes next on the platform.</p></Reveal>
          </div>
          <Reveal><a className="btn btn--gold btn--lg" href={DEMO}>Book a demo<Arrow /></a></Reveal>
        </div>
        <div className="close__word" ref={ref} aria-hidden="true">
          {'MODETRI'.split('').map((c, i) => (
            <motion.span key={i} initial={{ y: '40%', opacity: 0 }} animate={inView ? { y: '0%', opacity: 1 } : undefined} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}>{c}</motion.span>
          ))}
          <span className="close__x">{inView && <StitchScene />}</span>
        </div>
        <div className="footer">
          <div style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
            <p className="serif" style={{ fontSize: 26 }}>Intelligence for fashion.</p>
            <p className="footer__lede">The AI platform for fashion retail, from design to doorstep.</p>
          </div>
          <div><h3>Products</h3><ul><li><a href="#how">Studio</a></li><li><a href="#platform">Fit</a></li><li><a href="#platform">Style</a></li><li><a href="#platform">Size</a></li><li><a href="#platform">Insights</a></li><li><a href="#platform">Design</a></li></ul></div>
          <div><h3>Studio</h3><ul><li><a href="#how">How it works</a></li><li><a href="#catalogue">Catalogue</a></li><li><a href="#checks">Quality checks</a></li><li><a href="#film">Film</a></li></ul></div>
          <div><h3>Company</h3><ul><li><a href="#who">Who it is for</a></li><li><a href="#questions">Questions</a></li><li><a href={DEMO}>Book a demo</a></li></ul></div>
          <div className="footer__legal"><span>© 2026 MODETRIX</span><span>AI that dresses retail.</span></div>
        </div>
      </div>
    </footer>
  );
}
