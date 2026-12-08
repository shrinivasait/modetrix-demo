const WORDS = ['Fashion brands', 'Marketplace sellers', 'Manufacturers', 'Catalogue teams', 'E-commerce stores', 'Designers', 'Merchandisers', 'Buyers', 'Retailers'];
export default function Strip() {
  const row = (k: string) => WORDS.map((w) => <span key={k + w}>{w}</span>);
  return (
    <div className="strip dark" aria-label="Built for fashion brands, marketplace sellers, manufacturers, catalogue teams, e-commerce stores, designers, merchandisers, buyers and retailers">
      <div className="strip__track" aria-hidden="true">{row('a')}{row('b')}</div>
    </div>
  );
}
