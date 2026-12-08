import type { Metadata } from 'next';
import SitePage from '../../components/SitePage';
import HeroLookbook from '../../components/HeroLookbook';

export const metadata: Metadata = { title: 'MODETRIX: the AI platform for fashion retail (Lookbook wall)' };

export default function Page() {
  return <SitePage hero={<HeroLookbook />} />;
}
