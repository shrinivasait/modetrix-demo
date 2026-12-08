import type { Metadata } from 'next';
import SitePage from '../../components/SitePage';
import HeroEditorial from '../../components/HeroEditorial';

export const metadata: Metadata = { title: 'MODETRIX: the AI platform for fashion retail (Editorial)' };

export default function Page() {
  return <SitePage hero={<HeroEditorial />} />;
}
