import { Link } from 'react-router-dom';
import './Hero.css';

function Hero() {
  return (
    <section className="hero container">
      <div className="hero__content">
        <span className="hero__eyebrow">New arrivals</span>
        <h1>
          Elevate your setup with cutting-edge electronics and premium support.
        </h1>
        <p>
          Shop our curated lineup of flagship phones, performance laptops, immersive audio,
          and smart accessories backed by concierge-level service.
        </p>
        <div className="hero__cta">
          <Link to="/products" className="btn btn--primary">
            Explore products
          </Link>
          <Link to="/products?category=Deals" className="btn btn--ghost">
            View current offers
          </Link>
        </div>
        <ul className="hero__highlights">
          <li>Free 2-day shipping</li>
          <li>24/7 expert support</li>
          <li>Flexible financing</li>
        </ul>
      </div>
      <div className="hero__visual">
        <div className="hero__card">
          <img
            src="https://images.unsplash.com/photo-1549921296-3ecf9c7010ec"
            alt="Premium laptop"
          />
          <div className="hero__card-info">
            <strong>AeroBook Ultra 15</strong>
            <span>Ships today</span>
          </div>
        </div>
        <div className="hero__flare" />
      </div>
    </section>
  );
}

export default Hero;
