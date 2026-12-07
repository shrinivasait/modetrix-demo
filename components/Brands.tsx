'use client';
import dynamic from 'next/dynamic';
import { Reveal, SplitWords } from './ui';

const FabricScene = dynamic(() => import('./FabricScene'), { ssr: false });
const ROWS = [
  ['Fashion brands', 'Shoot every collection without a model, photographer or studio, and show each piece on many body types and skin tones.'],
  ['Marketplace sellers', 'List on Myntra, Flipkart, Ajio and others in minutes, with images in the format each marketplace asks for.'],
  ['Manufacturers', 'Show a new piece on a model to buyers before you cut a single metre, and keep unreleased designs private.'],
  ['E-commerce and catalogue teams', 'Fill the catalogue at a lower cost per image, then cut returns with try-on and size prediction as they arrive.'],
];

export default function Brands() {
  return (
    <section className="section" id="who" aria-labelledby="who-h">
      <div className="wrap brands">
        <div>
          <p className="eyebrow">Who it is for</p>
          <SplitWords id="who-h" as="h2" className="h2" text="Built for the whole fashion trade." italic={['fashion', 'trade.']} />
          <ul className="brands__rows">
            {ROWS.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08}>
                <li><span>0{i + 1}</span><b>{t}</b><p>{d}</p></li>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal y={60}>
          <div className="fabric">
            <FabricScene />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
