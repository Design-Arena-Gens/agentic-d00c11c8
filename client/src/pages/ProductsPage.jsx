import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductGrid from '../components/products/ProductGrid';
import ProductFilters from '../components/products/ProductFilters';
import { fetchProducts } from '../services/productService';
import './ProductsPage.css';

function parseSearchParams(searchParams) {
  const brand = searchParams.get('brand')
    ? searchParams.get('brand').split(',')
    : [];
  const category = searchParams.get('category')
    ? searchParams.get('category').split(',')
    : [];
  const type = searchParams.get('type')
    ? searchParams.get('type').split(',')
    : [];

  return {
    search: searchParams.get('search') || '',
    brand,
    category,
    type,
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || ''
  };
}

function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterOptions, setFilterOptions] = useState({
    brands: [],
    categories: [],
    types: []
  });

  const filters = useMemo(() => parseSearchParams(searchParams), [searchParams]);

  useEffect(() => {
    let ignore = false;

    const params = Object.fromEntries(
      [...searchParams.entries()].filter(([, value]) => value)
    );

    setLoading(true);
    fetchProducts({ limit: 24, ...params })
      .then((data) => {
        if (ignore) return;
        setProducts(data.items);
        setPagination(data.pagination);
        if (!filterOptions.brands.length && data.items.length) {
          const brands = [...new Set(data.items.map((item) => item.brand))];
          const categories = [
            ...new Set(data.items.map((item) => item.category))
          ];
          const types = [...new Set(data.items.map((item) => item.type))];
          setFilterOptions({
            brands,
            categories,
            types
          });
        }
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [searchParams, filterOptions.brands.length]);

  const handleFilterApply = (next) => {
    const nextParams = new URLSearchParams(searchParams);

    if (next.brand?.length) {
      nextParams.set('brand', next.brand.join(','));
    } else {
      nextParams.delete('brand');
    }

    if (next.category?.length) {
      nextParams.set('category', next.category.join(','));
    } else {
      nextParams.delete('category');
    }

    if (next.type?.length) {
      nextParams.set('type', next.type.join(','));
    } else {
      nextParams.delete('type');
    }

    if (next.minPrice) nextParams.set('minPrice', next.minPrice);
    else nextParams.delete('minPrice');

    if (next.maxPrice) nextParams.set('maxPrice', next.maxPrice);
    else nextParams.delete('maxPrice');

    nextParams.delete('page');
    setSearchParams(nextParams);
  };

  return (
    <div className="container products-page">
      <div className="products-page__sidebar">
        <ProductFilters
          options={filterOptions}
          initialFilters={filters}
          onApply={handleFilterApply}
        />
      </div>
      <div className="products-page__content">
        <header className="products-page__header">
          <div>
            <h1>All products</h1>
            <p>
              Browse flagship phones, laptops, audio gear, and accessories curated by
              Elite Electronics.
            </p>
          </div>
          <div className="products-page__summary">
            {pagination ? (
              <span>
                {pagination.total} products · Page {pagination.page} of {pagination.pages}
              </span>
            ) : (
              <span />
            )}
          </div>
        </header>
        {loading && (
          <div className="products-page__loading">Loading products...</div>
        )}
        {error && (
          <div className="alert alert--danger">
            Unable to load products: {error}
          </div>
        )}
        {!loading && !error && products.length === 0 && (
          <div className="products-page__empty">
            <h3>No products match your filters</h3>
            <p>Try adjusting your filters or search terms.</p>
          </div>
        )}
        {!loading && !error && products.length > 0 && (
          <ProductGrid products={products} />
        )}
      </div>
    </div>
  );
}

export default ProductsPage;
