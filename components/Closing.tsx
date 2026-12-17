'use client';
import dynamic from 'next/dynamic';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import Scene3D from './Scene3D';
import { Arrow, DEMO, Reveal, SplitWords, StitchX } from './ui';

const StitchScene = dynamic(() => import('./StitchScene'), { ssr: false });

type Props = { cta?: boolean; title?: string; italic?: string[]; lead?: string };

export default function Closing({ cta = true, title = 'See what MODETRIX can do for your brand.', italic = ['your', 'brand.'], lead = 'Bring a sketch or a product photo. We will show you Design and Studio on your own work, then walk you through what comes next.' }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  return (
    <footer className="close dark" id="contact" aria-labelledby={cta ? 'close-h' : undefined}>
      <div className="wrap">
        {cta && <div className="close__head">
          <div style={{ display: 'grid', gap: 20 }}>
            <SplitWords id="close-h" as="h2" className="h2" text={title} italic={italic} />
            <Reveal><p className="lead">{lead}</p></Reveal>
          </div>
          <Reveal><a className="btn btn--gold btn--lg" href={DEMO}>Book a demo<Arrow /></a></Reveal>
        </div>}
        <div className="close__word" ref={ref} aria-hidden="true">
          {'MODETRI'.split('').map((c, i) => (
            <motion.span key={i} initial={{ y: '40%', opacity: 0 }} animate={inView ? { y: '0%', opacity: 1 } : undefined} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}>{c}</motion.span>
          ))}
          <span className="close__x">{inView && <Scene3D fallback={<StitchX className="close__still" weight={1.4} />}><StitchScene /></Scene3D>}</span>
        </div>
        <div className="footer">
          <div style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
            <p className="serif" style={{ fontSize: 26 }}>Intelligence for fashion.</p>
            <p className="footer__lede">The AI platform for fashion retail, from design to doorstep.</p>
          </div>
          <div><h3>Products</h3><ul><li><a href="/design/">Design</a></li><li><a href="/studio/">Studio</a></li><li><a href="/insights/">Insights</a></li><li><a href="/fit/">Fit</a></li><li><a href="/size/">Size</a></li><li><a href="/style/">Style</a></li></ul></div>
          <div><h3>Explore</h3><ul><li><a href="/design/#sketch">Sketch to garment</a></li><li><a href="/design/#pattern">Graded patterns</a></li><li><a href="/studio/#how">How Studio works</a></li><li><a href="/studio/#catalogue">Studio catalogue</a></li></ul></div>
          <div><h3>Company</h3><ul><li><a href="/#why">Why MODETRIX</a></li><li><a href="/#who">Who it is for</a></li><li><a href="/#questions">Questions</a></li><li><a href={DEMO}>Book a demo</a></li></ul></div>
          <div className="footer__legal"><span>© 2026 MODETRIX</span><span>AI that dresses retail.</span></div>
        </div>
      </div>
    </footer>
  );
}
