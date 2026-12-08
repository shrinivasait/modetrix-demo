import type { ReactNode } from 'react';
import Nav from './Nav';
import Strip from './Strip';
import Roadmap from './Roadmap';
import HowItWorks from './HowItWorks';
import StudioWindow from './StudioWindow';
import Catalogue from './Catalogue';
import Checks from './Checks';
import Film from './Film';
import Brands from './Brands';
import Faq from './Faq';
import Closing from './Closing';

/** The whole site with a given hero, so hero versions can live on their own routes. */
export default function SitePage({ hero }: { hero: ReactNode }) {
  return (
    <>
      <Nav />
      <main>
        {hero}
        <Strip />
        <Roadmap />
        <HowItWorks />
        <StudioWindow />
        <Catalogue />
        <Checks />
        <Film />
        <Brands />
        <Faq />
      </main>
      <Closing />
    </>
  );
}
