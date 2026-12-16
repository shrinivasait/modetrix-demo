import type { Metadata } from 'next';
import Nav from '../../components/Nav';
import ComingSoon from '../../components/ComingSoon';
import { SOON, type SoonSlug } from '../../components/soon';
import Available from '../../components/Available';
import Closing from '../../components/Closing';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(SOON).map((product) => ({ product }));
type P = { params: Promise<{ product: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = SOON[(await params).product as SoonSlug];
  const title = `MODETRIX ${p.n}: coming soon`;
  return { title, description: p.d, openGraph: { title, description: p.d, type: 'website', images: ['/media/film-poster.jpg'] } };
}

export default async function Page({ params }: P) {
  const slug = (await params).product as SoonSlug;
  return (
    <>
      <Nav current={slug} />
      <main>
        <ComingSoon slug={slug} />
        <Available title="Ready while you wait." italic={['while', 'you', 'wait.']} />
      </main>
      <Closing />
    </>
  );
}
