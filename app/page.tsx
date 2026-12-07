import Nav from '../components/Nav';
import Hero from '../components/Hero';
import Strip from '../components/Strip';
import HowItWorks from '../components/HowItWorks';
import StudioWindow from '../components/StudioWindow';
import Catalogue from '../components/Catalogue';
import Checks from '../components/Checks';
import Film from '../components/Film';
import Brands from '../components/Brands';
import Roadmap from '../components/Roadmap';
import Faq from '../components/Faq';
import Closing from '../components/Closing';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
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
