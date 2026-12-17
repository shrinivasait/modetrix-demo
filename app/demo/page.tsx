import type { Metadata } from 'next';
import Nav from '../../components/Nav';
import DemoForm from '../../components/DemoForm';
import Closing from '../../components/Closing';

const title = 'Book a MODETRIX demo';
const description = 'See MODETRIX Design and Studio on your own sketch or product photo.';
export const metadata: Metadata = { title, description, openGraph: { title, description, type: 'website', images: ['/media/film-poster.jpg'] } };

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <section className="ph dm" id="top" aria-labelledby="hero-h">
          <div className="wrap dm__grid">
            <div className="dm__copy">
              <h1 id="hero-h" className="ph__h1">Book a demo on <em>your own work.</em></h1>
              <p className="lead">Bring a sketch or a product photo. We will show you Design and Studio on it, live.</p>
              <div className="dm__pics" aria-hidden="true">
                <img src="/media/product-gown.webp" alt="" />
                <span />
                <img src="/media/result-gown.webp" alt="" />
              </div>
            </div>
            <DemoForm />
          </div>
        </section>
      </main>
      <Closing cta={false} />
    </>
  );
}
