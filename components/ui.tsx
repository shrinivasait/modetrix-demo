'use client';
import { motion, useInView } from 'motion/react';
import { Fragment, useId, useRef, type ReactNode } from 'react';

const ease = [0.22, 1, 0.36, 1] as const;

/** A heading whose words rise into place once, when it first comes into view. */
export function SplitWords({ id, text, className, delay = 0, as = 'h2', italic = [] }: { id?: string; text: string; className?: string; delay?: number; as?: 'h1' | 'h2' | 'h3'; italic?: string[] }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const Tag = as;
  const words = text.split(' ');
  return (
    <Tag ref={ref} id={id} className={className} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="split__w" aria-hidden="true">
            <motion.span
              className="split__i"
              initial={{ y: '135%' }}
              animate={inView ? { y: '0%' } : undefined}
              transition={{ duration: 1.1, ease, delay: delay + i * 0.06 }}
            >
              {italic.includes(w.replace(/[.,]/g, '')) || italic.includes(w) ? <em>{w}</em> : w}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}

/** Content that settles up into place once. */
export function Reveal({ children, delay = 0, y = 28, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Arrow() {
  return (
    <svg className="btn__arrow" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1.5 7h10M7.5 3l4 4-4 4" />
    </svg>
  );
}

/** The brand's X, drawn as a gold cross-stitch; with draw, each diagonal is sewn in once on load. */
export function StitchX({ className, draw = false, weight = 2.6 }: { className?: string; draw?: boolean; weight?: number }) {
  const id = useId().replace(/:/g, '');
  const dashes = { strokeWidth: weight, strokeDasharray: '4.6 2.6', fill: 'none', stroke: 'currentColor' } as const;
  if (!draw) return (<svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3 21 21M21 3 3 21" {...dashes} /></svg>);
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <mask id={`m${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <motion.path d="M3 3 21 21" stroke="#fff" strokeWidth="5" fill="none" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease, delay: 0.5 }} />
        <motion.path d="M21 3 3 21" stroke="#fff" strokeWidth="5" fill="none" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease, delay: 1.2 }} />
      </mask>
      <path d="M3 3 21 21M21 3 3 21" {...dashes} mask={`url(#m${id})`} />
    </svg>
  );
}

export const DEMO = 'mailto:hello@modetrix.example?subject=MODETRIX%20demo';
