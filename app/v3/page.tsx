import type { Metadata } from 'next';
import SitePage from '../../components/SitePage';
import HeroJourney from '../../components/HeroJourney';

export const metadata: Metadata = { title: 'MODETRIX: the AI platform for fashion retail (Garment journey)' };

export default function Page() {
  return <SitePage hero={<HeroJourney />} />;
}
