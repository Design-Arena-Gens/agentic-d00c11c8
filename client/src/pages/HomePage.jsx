import { useEffect, useState } from 'react';
import Hero from '../components/home/Hero';
import PromoBanner from '../components/home/PromoBanner';
import CategoryTiles from '../components/home/CategoryTiles';
import StatsStrip from '../components/home/StatsStrip';
import FeaturedProducts from '../components/home/FeaturedProducts';
import { fetchFeaturedProducts } from '../services/productService';

function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFeaturedProducts()
      .then(setFeatured)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <>
      <Hero />
      <PromoBanner />
      <StatsStrip />
      {error ? (
        <div className="container">
          <div className="alert alert--danger">
            Unable to load featured products: {error}
          </div>
        </div>
      ) : (
        <FeaturedProducts products={featured} />
      )}
      <CategoryTiles />
    </>
  );
}

export default HomePage;
