import PropTypes from 'prop-types';
import ProductGrid from '../products/ProductGrid';
import './FeaturedProducts.css';

function FeaturedProducts({ products }) {
  if (!products.length) {
    return null;
  }

  return (
    <section className="featured-products container">
      <header>
        <h2>Featured drops</h2>
        <p>High-performance tech curated by our experts this week.</p>
      </header>
      <ProductGrid products={products} />
    </section>
  );
}

FeaturedProducts.propTypes = {
  products: PropTypes.arrayOf(PropTypes.object).isRequired
};

export default FeaturedProducts;
