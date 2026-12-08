import type { Metadata } from 'next';
import SitePage from '../../components/SitePage';
import HeroCover from '../../components/HeroCover';

export const metadata: Metadata = { title: 'MODETRIX: the AI platform for fashion retail (Cover)' };

export default function Page() {
  return <SitePage hero={<HeroCover />} />;
}
