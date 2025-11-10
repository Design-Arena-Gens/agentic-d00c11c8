import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProduct } from '../services/productService';
import { useCart } from '../contexts/CartContext';
import './ProductDetailPage.css';

function ProductDetailPage() {
  const { productId } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchProduct(productId)
      .then(setProduct)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [productId]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '3rem 0' }}>
        Loading product...
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ padding: '3rem 0' }}>
        <div className="alert alert--danger">
          Unable to load product: {error}
        </div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  const image =
    product.images?.[0]?.url ||
    'https://images.unsplash.com/photo-1510554310709-f30d5829fc21';

  return (
    <div className="container product-detail">
      <div className="product-detail__gallery">
        <img src={image} alt={product.images?.[0]?.alt || product.name} />
      </div>
      <div className="product-detail__content">
        <h1>{product.name}</h1>
        <p className="product-detail__brand">{product.brand}</p>
        <p className="product-detail__description">{product.description}</p>
        <div className="product-detail__pricing">
          <span className="product-detail__price">
            ${product.price.toFixed(2)}
          </span>
          <span className="product-detail__stock">
            {product.stock > 0 ? `${product.stock} units available` : 'Out of stock'}
          </span>
        </div>
        <div className="product-detail__specs">
          {product.features?.length > 0 && (
            <ul>
              {product.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          )}
          {product.specs && (
            <dl>
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <button
          type="button"
          className="product-detail__cta btn btn--primary"
          disabled={product.stock <= 0}
          onClick={() => addItem(product, 1)}
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetailPage;
