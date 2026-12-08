const WORDS = ['Fashion brands', 'Marketplace sellers', 'Manufacturers', 'Catalogue teams', 'E-commerce stores', 'Designers', 'Merchandisers', 'Buyers', 'Retailers'];
export default function Strip() {
  return (
    <div className="strip dark">
      <ul className="wrap strip__list" aria-label="Who MODETRIX is built for">{WORDS.map((w) => <li key={w}>{w}</li>)}</ul>
    </div>
  );
}
