'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Arrow, DEMO } from './ui';

const ease = [0.22, 1, 0.36, 1] as const;
const STEP = 4600;

type Stage = { word: string; product: string; line: string; live?: boolean; fig: 'sketch' | 'forecast' | 'studio' | 'gown' | 'tryon'; card?: ReactNode };

const STAGES: Stage[] = [
  {
    word: 'Design', product: 'Design', line: 'From first sketch to finished garment.', fig: 'sketch', live: true,
    card: (
      <div className="cv__card">
        <small>One sketch in</small>
        <div className="cv__flow"><img src="/media/design-blush-sketch.webp" alt="" /><span aria-hidden="true">&rarr;</span>
          <img src="/media/design-blush.webp" alt="" style={{ animationDelay: '1.6s' }} /></div>
        <b>A garment you can show</b>
      </div>
    ),
  },
  {
    word: 'Forecast', product: 'Insights', line: 'Know what will sell before you make it.', fig: 'forecast',
    card: (
      <div className="cv__card">
        <small>Demand, next season</small>
        <ul className="cv__fc">
          {([['Coral', '#e2603f', 88, '▲ High'], ['Ivory', '#e9e2d4', 52, 'Steady'], ['Navy', '#2b3f6e', 22, '▼ Low']] as const).map(([n, c, w, t], k) => (
            <li key={n}><i style={{ background: c }} />{n}<span><em style={{ width: `${w}%`, animationDelay: `${0.5 + k * 0.12}s` }} /></span><b className={k === 0 ? 'is-up' : ''}>{t}</b></li>
          ))}
        </ul>
        <b>Make more coral</b>
      </div>
    ),
  },
  {
    word: 'Photograph', product: 'Studio', line: 'On-model photos from one product photo.', fig: 'studio', live: true,
    card: (
      <div className="cv__card">
        <small>One product photo in</small>
        <div className="cv__flow"><img className="is-flat" src="/media/product-gown.webp" alt="" /><span aria-hidden="true">&rarr;</span>
          {['result-gown', 'result-rose', 'result-cutout'].map((r, k) => <img key={r} src={`/media/${r}.webp`} alt="" style={{ animationDelay: `${2.2 + k * 0.12}s` }} />)}</div>
        <b>On-model, ready</b>
      </div>
    ),
  },
  {
    word: 'Try on', product: 'Fit', line: 'Shoppers try it on before they buy.', fig: 'tryon',
    card: (
      <div className="cv__card">
        <small>The shopper&rsquo;s own photo</small>
        <div className="cv__flow"><img src="/media/model-m3.webp" alt="" /><span aria-hidden="true">&rarr;</span><img src="/media/result-gown.webp" alt="" style={{ animationDelay: '3s' }} /></div>
        <b className="cv__ok"><i aria-hidden="true" />Looks good on you</b>
      </div>
    ),
  },
  {
    word: 'Size', product: 'Size', line: 'The right size first time, fewer returns.', fig: 'gown',
    card: (
      <div className="cv__card cv__card--size">
        <small>Best size</small>
        <strong>S</strong>
        <div className="cv__sz">{['XS', 'S', 'M', 'L'].map((z) => <i key={z} className={z === 'S' ? 'is-on' : ''}>{z}</i>)}</div>
        <div className="cv__mm"><span>Bust <b>84</b></span><span>Waist <b>66</b></span><span>Hip <b>92</b></span></div>
      </div>
    ),
  },
  {
    word: 'Style', product: 'Style', line: 'Complete looks that lift every basket.', fig: 'gown',
    card: (
      <div className="cv__card">
        <small>Complete the edit</small>
        <div className="cv__flow cv__flow--3">{['result-rose', 'result-cutout', 'result-puff'].map((r, k) => <img key={r} src={`/media/${r}.webp`} alt="" style={{ animationDelay: `${0.25 + k * 0.12}s` }} />)}</div>
        <b>3 looks to pair</b>
      </div>
    ),
  },
];

function Word({ text }: { text: string }) {
  const n = text.length;
  return (
    <span className="cv__wordin" style={{ '--n': n } as CSSProperties}>
      {text.split('').map((c, k) => (
        <span className="cv__l" key={k}>
          <motion.span initial={{ y: '150%' }} animate={{ y: '0%' }} exit={{ y: '-150%' }} transition={{ duration: 0.9, ease, delay: k * 0.035 }}>{c === ' ' ? ' ' : c}</motion.span>
        </span>
      ))}
    </span>
  );
}

export default function HeroCover() {
  const [s, setS] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const [off, setOff] = useState(false);
  const root = useRef<HTMLElement>(null);
  const st = STAGES[s];

  useEffect(() => {
    document.documentElement.classList.add('hero-dark');
    const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm) { setStill(true); setPaused(true); setS(2); }
    const q = Number(new URLSearchParams(location.search).get('stage'));
    if (q >= 1 && q <= STAGES.length) { setPaused(true); setS(q - 1); }
    return () => document.documentElement.classList.remove('hero-dark');
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOff(!e.isIntersecting), { rootMargin: '80px 0px' });
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (paused || off) return;
    const t = setTimeout(() => setS((n) => (n + 1) % STAGES.length), STEP);
    return () => clearTimeout(t);
  }, [s, paused, off]);

  const move = (e: React.PointerEvent) => {
    if (still || e.pointerType !== 'mouse') return;
    const r = root.current!.getBoundingClientRect();
    root.current!.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    root.current!.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  return (
    <section ref={root} className={`cv dark is-${st.fig}${off ? ' is-off' : ''}`} id="top" aria-labelledby="hero-h" onPointerMove={move}>
      <div className="cv__glow" aria-hidden="true" />

      <div className="cv__word" aria-hidden="true">
        <AnimatePresence initial={false}>
          <Word key={st.word} text={st.word} />
        </AnimatePresence>
      </div>

      <div className="cv__word cv__word--line" aria-hidden="true">
        <AnimatePresence initial={false}>
          <Word key={st.word} text={st.word} />
        </AnimatePresence>
      </div>

      {st.fig === 'forecast' && (
        <div className="cv__ways" aria-hidden="true">
          <figure className="cv__way cv__way--l"><img src="/media/fig-gown-navy.webp" alt="" /></figure>
          <figure className="cv__way cv__way--r"><img src="/media/fig-gown-ivory.webp" alt="" /></figure>
        </div>
      )}
      <motion.div className="cv__fig" key="fig" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.6, ease, delay: 0.2 }} aria-hidden="true">
        <div className="cv__back" />
        <img key={s === 0 ? `draw${s}` : 'sk'} className={`cv__sketch ${s === 0 ? 'is-draw' : ''}`} src="/media/fig-sketch.webp" alt="" />
        <img className="cv__before" src="/media/fig-before.webp" alt="" />
        <div key={`g${s}`} className={`cv__gown ${st.fig === 'tryon' ? 'is-wipe is-late' : st.fig === 'studio' ? 'is-wipe' : ''}`}>
          <img src="/media/fig-gown.webp" alt="" />
          {st.fig === 'studio' || st.fig === 'tryon' ? <span className="cv__seam" /> : null}
        </div>
        {st.word === 'Size' && (
          <svg className="cv__measure" viewBox="0 0 100 154" preserveAspectRatio="none">
            <line x1="33" y1="46" x2="64" y2="46" /><line x1="37" y1="63" x2="60" y2="63" /><line x1="28" y1="78" x2="72" y2="78" />
          </svg>
        )}
      </motion.div>

      <div className="cv__side">
        <AnimatePresence mode="wait">{st.card && <motion.div key={s} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.6, ease, delay: 0.35 }}>{st.card}</motion.div>}</AnimatePresence>
      </div>

      <div className="wrap cv__foot">
        <motion.div className="cv__copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease, delay: 0.6 }}>
          <h1 id="hero-h" className="cv__h1">The AI platform for <em>fashion retail.</em></h1>
          <p>Six products, one garment&rsquo;s whole life: designed, forecast, photographed, tried on, sized and styled. Design and Studio are open now.</p>
          <div className="hero__cta">
            <a className="btn btn--gold btn--lg" href={DEMO}>Book a demo<Arrow /></a>
            <a className="btn btn--ghost btn--lg" href="#platform">See the products</a>
          </div>
        </motion.div>

        <motion.div className="cv__meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.9 }}>
          <div className="cv__now" aria-live="polite">
            <span className="cv__num">0{s + 1}<small>/06</small></span>
            <span>{st.live ? <em className="cv__live">Available now</em> : <em>Coming soon</em>}<b>{st.product}</b><br />{st.line}<small className={`cv__mmline ${st.word === 'Size' ? 'is-on' : ''}`} aria-hidden={st.word !== 'Size'}><span>Bust 84</span> &middot; <span>Waist 66</span> &middot; <span>Hip 92</span></small></span>
          </div>
          <div className="cv__steps">
            {STAGES.map((x, i) => (
              <button key={x.product} type="button" aria-label={x.product} aria-pressed={i === s} className={i === s ? 'is-on' : i < s ? 'is-done' : ''} onClick={() => { setS(i); setPaused(true); }}>
                {i === s && !paused && <i key={s} style={{ animationDuration: `${STEP}ms` }} />}
              </button>
            ))}
            <button type="button" className="cv__pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Play' : 'Pause'}>
              {paused ? <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9l7.5-4.5Z" /></svg> : <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5h2v9H3Zm4 0h2v9H7Z" /></svg>}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
