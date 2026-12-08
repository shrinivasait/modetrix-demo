import type { Metadata } from 'next';
import SitePage from '../../components/SitePage';
import HeroCinema from '../../components/HeroCinema';

export const metadata: Metadata = { title: 'MODETRIX: the AI platform for fashion retail (Cinematic)' };

export default function Page() {
  return <SitePage hero={<HeroCinema />} />;
}
