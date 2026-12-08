import type { Metadata } from 'next';
import SitePage from '../../components/SitePage';
import Hero from '../../components/Hero';

export const metadata: Metadata = { title: 'MODETRIX: the AI platform for fashion retail (Hub)' };

export default function Page() {
  return <SitePage hero={<Hero />} />;
}
