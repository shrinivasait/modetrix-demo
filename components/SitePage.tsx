import type { ReactNode } from 'react';
import Nav from './Nav';
import Problem from './Problem';
import About from './About';
import Roadmap from './Roadmap';
import Available from './Available';
import Brands from './Brands';
import Faq from './Faq';
import Closing from './Closing';

/** The home page with a given hero: what is ready, the problem, what MODETRIX is, the products, who it serves. */
export default function SitePage({ hero }: { hero: ReactNode }) {
  return (
    <>
      <Nav />
      <main>
        {hero}
        <Available />
        <Problem />
        <About />
        <Roadmap />
        <Brands />
        <Faq />
      </main>
      <Closing />
    </>
  );
}
