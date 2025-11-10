import './PromoBanner.css';

const promos = [
  {
    title: 'EliteCare+ Coverage',
    subtitle: 'Protect every device with next-day replacement and VIP support.',
    accent: 'Now 40% off'
  },
  {
    title: 'Smart Home Bundles',
    subtitle: 'Build an intelligent home with curated bundles and installation.',
    accent: 'Save up to $300'
  },
  {
    title: 'Creator Studio Kits',
    subtitle: 'High-performance gear tuned for video editors and streamers.',
    accent: 'Limited release'
  }
];

function PromoBanner() {
  return (
    <section className="promo container">
      {promos.map((promo) => (
        <article key={promo.title} className="promo__card">
          <h3>{promo.title}</h3>
          <p>{promo.subtitle}</p>
          <span>{promo.accent}</span>
        </article>
      ))}
    </section>
  );
}

export default PromoBanner;
