import type { Metadata } from 'next';
import Nav from '../../components/Nav';
import ProductHero from '../../components/ProductHero';
import DesignSketches from '../../components/DesignSketches';
import PatternTable from '../../components/PatternTable';
import DesignPack from '../../components/DesignPack';
import Faq from '../../components/Faq';
import Available from '../../components/Available';
import Closing from '../../components/Closing';
import { DESIGN_QA } from '../../components/faqs';

const title = 'MODETRIX Design: finished garments and graded patterns for designers';
const description = 'For designers and garment makers. See a sketch as a finished garment, and get graded, print-ready patterns with a tech pack.';
export const metadata: Metadata = { title, description, openGraph: { title, description, type: 'website', images: ['/media/design-share.jpg'] } };

export default function Page() {
  return (
    <>
      <Nav current="design" />
      <main>
        <ProductHero name="Design" title="Your sketch, as a" accent="finished garment." lead="For designers and garment makers. See a drawing in real cloth and colour, then draft graded patterns for the styles you put into production." more={['See a pattern', '#pattern']}
          after="/media/design-blush.webp" altAfter="Blush pink off-shoulder gown with ruffled sleeves and a tiered ruffle train, on a dress form" card="/media/design-blush-sketch.webp" altCard="The pencil sketch of the gown in a spiral sketchbook" kind="page" />
        <DesignSketches />
        <PatternTable />
        <DesignPack />
        <Faq items={DESIGN_QA} />
        <Available only="studio" title="Then photograph it on a model." italic={['on\u00a0a\u00a0model.']} />
      </main>
      <Closing title="See Design on your own sketch." italic={['your', 'own', 'sketch.']} lead="Bring a drawing and we will turn it into a finished garment with you, live." />
    </>
  );
}
