import type { Metadata } from 'next';
import SitePage from '../../components/SitePage';
import HeroPlatform from '../../components/HeroPlatform';

export const metadata: Metadata = { title: 'MODETRIX: the AI platform for fashion retail (Platform)' };

export default function Page() {
  return <SitePage hero={<HeroPlatform />} />;
}
