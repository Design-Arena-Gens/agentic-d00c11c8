import './StatsStrip.css';

const stats = [
  { value: '25k+', label: 'Happy shoppers' },
  { value: '1.2k', label: '5-star reviews' },
  { value: '48hr', label: 'Delivery speed' },
  { value: '99.9%', label: 'Uptime for support' }
];

function StatsStrip() {
  return (
    <section className="stats-strip">
      <div className="container stats-strip__grid">
        {stats.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StatsStrip;
