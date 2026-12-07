'use client';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { SplitWords } from './ui';

export default function Film() {
  const ref = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 24]);
  return (
    <section className="section dark" id="film" aria-labelledby="film-h">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div style={{ display: 'grid', gap: 20 }}>
            <p className="eyebrow">The film</p>
            <SplitWords id="film-h" as="h2" className="h2" text="Studio in 108 seconds." italic={['seconds.']} />
          </div>
          <p className="lead">From the cost of a shoot to the finished image, in under two minutes.</p>
        </div>
        <motion.div className="film" ref={ref} style={{ scale, borderRadius: radius }}>
          {playing ? (
            <video src="/media/modetrix-studio-film.mp4" poster="/media/film-poster.jpg" controls autoPlay playsInline aria-label="MODETRIX Studio film, 1 minute 48 seconds, with narration" />
          ) : (
            <>
              <img className="film__poster" src="/media/film-poster.jpg" alt="" />
              <button className="film__play" type="button" onClick={() => setPlaying(true)} aria-label="Play the MODETRIX Studio film, 1 minute 48 seconds">
                <span className="film__disc"><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg></span>
                <span className="film__label">Play the film<small>1:48 · narrated</small></span>
              </button>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
