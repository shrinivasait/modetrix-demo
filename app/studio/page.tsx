import type { Metadata } from 'next';
import Nav from '../../components/Nav';
import ProductHero from '../../components/ProductHero';
import HowItWorks from '../../components/HowItWorks';
import StudioWindow from '../../components/StudioWindow';
import Catalogue from '../../components/Catalogue';
import Checks from '../../components/Checks';
import Faq from '../../components/Faq';
import Available from '../../components/Available';
import Closing from '../../components/Closing';
import { STUDIO_QA } from '../../components/faqs';

const title = 'MODETRIX Studio: on-model photos from one product photo';
const description = 'AI photoshoots for fashion brands and sellers. Add a product photo and a model photo, and get a listing-ready on-model image.';
export const metadata: Metadata = { title, description, openGraph: { title, description, type: 'website', images: ['/media/film-poster.jpg'] } };

export default function Page() {
  return (
    <>
      <Nav current="studio" />
      <main>
        <ProductHero name="Studio" title="On-model photos from" accent="one product photo." lead="Studio dresses your model in your exact garment, so a new style can be on the listing without booking a shoot." more={['See how it works', '#how']}
          before="/media/model-m3.webp" after="/media/result-cutout.webp" altAfter="A model in a black cut-out mini dress with silver piping" card="/media/product-cutout.webp" altCard="Product photo of the same cut-out dress" kind="photo" />
        <HowItWorks />
        <StudioWindow />
        <Catalogue />
        <Checks />
        <Faq items={STUDIO_QA} />
        <Available only="design" title="Start earlier, at the sketch." italic={['at\u00a0the\u00a0sketch.']} />
      </main>
      <Closing title="See Studio on your own product." italic={['your', 'own', 'product.']} lead="Bring a product photo and we will photograph it on a model with you, live." />
    </>
  );
}
