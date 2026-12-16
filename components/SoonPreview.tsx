import type { SoonSlug } from './soon';

/** A still look at each product that is not open yet. */
export default function SoonPreview({ slug }: { slug: SoonSlug }) {
  if (slug === 'insights') return (
    <div className="pv sp sp--insights">
      <div className="sp__range">
        {([['product-rose', 'Rose-trim dress', 'Rising', 'up'], ['product-cutout', 'Cut-out dress', 'Steady', ''], ['product-gown', 'Ruffled gown', 'Rising', 'up']] as const).map(([i, n, t, c]) => (
          <div key={i}><img src={`/media/${i}.webp`} alt="" /><b>{n}</b><span className={c}>{t}</span></div>
        ))}
      </div>
      <div className="pv__chart"><p>Demand, next season</p><strong>Rose-trim dress</strong><div className="pv__bars">{[24, 30, 28, 40, 48, 66, 84].map((h, k) => <i key={k} className={k > 4 ? 'is-f' : ''} style={{ height: `${h}%`, animationDelay: `${k * 0.08}s` }} />)}</div></div>
    </div>
  );
  if (slug === 'fit') return (
    <div className="pv pv--fit">
      <div className="pv__you"><img src="/media/model-m3.webp" alt="" /><small>Shopper&rsquo;s photo</small></div>
      <div className="pv__phone"><img src="/media/result-gown.webp" alt="" /><span>Try it on</span></div>
    </div>
  );
  if (slug === 'size') return (
    <div className="pv pv--size">
      <img src="/media/result-blazer.webp" alt="" />
      <div className="pv__card"><p>Best size</p><strong>M</strong><div className="pv__sz">{['XS', 'S', 'M', 'L', 'XL'].map((z) => <i key={z} className={z === 'M' ? 'is-on' : ''}>{z}</i>)}</div><small>Room at the shoulder for a knit</small></div>
    </div>
  );
  return (
    <div className="pv pv--style">
      <img className="pv__main" src="/media/result-tee.webp" alt="" />
      <div className="sp__with">
        <p>Wear it with</p>
        {([['Shoulder bag', '90% 58%', '190%'], ['Leather belt', '45% 57%', '400%'], ['Mini skirt', '42% 73%', '190%']] as const).map(([n, at, z]) => (
          <div key={n}><i style={{ backgroundPosition: at, backgroundSize: z }} /><b>{n}</b></div>
        ))}
      </div>
    </div>
  );
}
