'use client';
import { Compare } from './Checks';
import { Reveal, SplitWords } from './ui';

export default function DesignSketches() {
  return (
    <section className="section" id="sketch" aria-labelledby="sketch-h" style={{ background: 'var(--bg-2)' }}>
      <div className="wrap">
        <div className="section-head section-head--split">
          <SplitWords id="sketch-h" as="h2" className="h2" text="See the garment before it is sewn." italic={['before']} />
          <Reveal><p className="lead">Photograph a page of your sketchbook or upload a flat drawing. Name the fabric and the colour, and Design shows you the finished piece.</p></Reveal>
        </div>
        <div className="sk">
          <Reveal y={50}>
            <div className="sk__pair">
              <img className="sk__gown" src="/media/design-champagne.webp" alt="Strapless ball gown in champagne organza on a dress form, with a draped bodice and layered skirt" loading="lazy" />
              <img className="sk__pencil" src="/media/design-champagne-sketch.webp" alt="The pencil sketch the gown came from" loading="lazy" />
            </div>
            <div className="sk__text"><h3>Draped ball gown</h3><p>Champagne organza over a full skirt, from a pencil sketch.</p></div>
          </Reveal>
          <Reveal y={50} delay={0.12}>
            <Compare a="/media/design-trench-sketch.webp" b="/media/design-trench.webp" altA="Flat line drawing of a belted, double-breasted trench coat" altB="The trench coat in navy cotton gabardine" tagA="Drawing" tagB="Design" pos="50% 50%" />
            <div className="sk__text"><h3>Trench coat</h3><p>Navy cotton gabardine, belted and double-breasted, from a flat drawing.</p></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
