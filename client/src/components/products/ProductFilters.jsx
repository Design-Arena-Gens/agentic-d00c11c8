import { useState } from 'react';
import PropTypes from 'prop-types';
import './ProductFilters.css';

function FilterGroup({ title, options, selected, onChange }) {
  return (
    <div className="filter-group">
      <h4>{title}</h4>
      <div className="filter-group__options">
        {options.map((option) => (
          <label key={option}>
            <input
              type="checkbox"
              value={option}
              checked={selected.includes(option)}
              onChange={(event) => {
                const { checked, value } = event.target;
                if (checked) {
                  onChange([...selected, value]);
                } else {
                  onChange(selected.filter((item) => item !== value));
                }
              }}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

FilterGroup.propTypes = {
  title: PropTypes.string.isRequired,
  options: PropTypes.arrayOf(PropTypes.string).isRequired,
  selected: PropTypes.arrayOf(PropTypes.string).isRequired,
  onChange: PropTypes.func.isRequired
};

function ProductFilters({ options, initialFilters, onApply }) {
  const [brands, setBrands] = useState(initialFilters.brand || []);
  const [categories, setCategories] = useState(initialFilters.category || []);
  const [types, setTypes] = useState(initialFilters.type || []);
  const [price, setPrice] = useState({
    min: initialFilters.minPrice || '',
    max: initialFilters.maxPrice || ''
  });

  const applyFilters = () => {
    onApply({
      brand: brands,
      category: categories,
      type: types,
      minPrice: price.min,
      maxPrice: price.max
    });
  };

  return (
    <aside className="product-filters">
      <div className="product-filters__header">
        <h3>Filters</h3>
        <button
          type="button"
          onClick={() => {
            setBrands([]);
            setCategories([]);
            setTypes([]);
            setPrice({ min: '', max: '' });
            onApply({});
          }}
        >
          Reset
        </button>
      </div>
      <FilterGroup
        title="Brand"
        options={options.brands}
        selected={brands}
        onChange={setBrands}
      />
      <FilterGroup
        title="Category"
        options={options.categories}
        selected={categories}
        onChange={setCategories}
      />
      <FilterGroup
        title="Product type"
        options={options.types}
        selected={types}
        onChange={setTypes}
      />
      <div className="filter-group">
        <h4>Price</h4>
        <div className="filter-group__price">
          <input
            type="number"
            placeholder="Min"
            value={price.min}
            onChange={(event) =>
              setPrice((prev) => ({ ...prev, min: event.target.value }))
            }
          />
          <span>to</span>
          <input
            type="number"
            placeholder="Max"
            value={price.max}
            onChange={(event) =>
              setPrice((prev) => ({ ...prev, max: event.target.value }))
            }
          />
        </div>
      </div>
      <button className="product-filters__cta" type="button" onClick={applyFilters}>
        Apply filters
      </button>
    </aside>
  );
}

ProductFilters.propTypes = {
  options: PropTypes.shape({
    brands: PropTypes.arrayOf(PropTypes.string),
    categories: PropTypes.arrayOf(PropTypes.string),
    types: PropTypes.arrayOf(PropTypes.string)
  }),
  initialFilters: PropTypes.object,
  onApply: PropTypes.func.isRequired
};

ProductFilters.defaultProps = {
  options: {
    brands: [],
    categories: [],
    types: []
  },
  initialFilters: {}
};

export default ProductFilters;
