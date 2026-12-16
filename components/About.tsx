import { Reveal, SplitWords } from './ui';

const HOLD = [
  ['The garment comes first', 'Cut, colour and trims stay true to your piece, because that is what the customer receives.'],
  ['Your designs stay yours', 'Sketches and product photos are used only to make your own work. They are never shared or published.'],
  ['Made for the people who do the work', 'Pattern cutters get patterns, catalogue teams get listing images, buyers get a clear answer.'],
];

export default function About() {
  return (
    <section className="section dark about" id="about" aria-labelledby="about-h">
      <div className="wrap">
        <SplitWords id="about-h" as="h2" className="h2 about__h" text="MODETRIX is one AI platform that follows a garment from first sketch to the shopper’s door." italic={['first', 'sketch', 'shopper’s', 'door.']} />
        <div className="about__grid">
          {HOLD.map(([t, d], i) => <Reveal key={t} delay={i * 0.08}><h3>{t}</h3><p>{d}</p></Reveal>)}
        </div>
      </div>
    </section>
  );
}
