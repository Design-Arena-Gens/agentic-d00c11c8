import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import './ProductCard.css';

function ProductCard({ product }) {
  const { addItem } = useCart();
  const image =
    product.images?.[0]?.url ||
    'https://images.unsplash.com/photo-1510554310709-f30d5829fc21';

  return (
    <article className="product-card">
      <Link to={`/products/${product._id}`} className="product-card__media">
        <img src={image} alt={product.images?.[0]?.alt || product.name} />
        {product.featured && <span className="product-card__badge">Featured</span>}
      </Link>
      <div className="product-card__content">
        <div>
          <p className="product-card__category">{product.brand}</p>
          <h3 className="product-card__title">{product.name}</h3>
          <p className="product-card__description">{product.description}</p>
        </div>
        <div className="product-card__footer">
          <div>
            <p className="product-card__price">${product.price.toFixed(2)}</p>
            <p className="product-card__stock">
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </p>
          </div>
          <button
            type="button"
            className="product-card__cta"
            onClick={() => addItem(product, 1)}
            disabled={product.stock <= 0}
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string,
    brand: PropTypes.string,
    price: PropTypes.number.isRequired,
    stock: PropTypes.number,
    featured: PropTypes.bool,
    images: PropTypes.array
  }).isRequired
};

export default ProductCard;
