import { useEffect, useState } from 'react';
import {
  createProduct,
  deleteProduct,
  fetchProducts,
  updateProduct
} from '../services/productService';
import './AdminProductsPage.css';

const blankProduct = {
  name: '',
  description: '',
  brand: '',
  category: '',
  type: '',
  price: '',
  stock: 0,
  featured: false,
  promo: ''
};

function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(blankProduct);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadProducts = () => {
    fetchProducts({ limit: 100 })
      .then((data) => setProducts(data.items))
      .catch((err) => setError(err.message));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        images: form.imageUrl
          ? [
              {
                url: form.imageUrl,
                alt: form.name
              }
            ]
          : []
      };

      if (editingId) {
        await updateProduct(editingId, payload);
      } else {
        await createProduct(payload);
      }
      setForm(blankProduct);
      setEditingId(null);
      loadProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      description: product.description,
      brand: product.brand,
      category: product.category,
      type: product.type,
      price: product.price,
      stock: product.stock,
      featured: product.featured,
      promo: product.promo || '',
      imageUrl: product.images?.[0]?.url || ''
    });
  };

  const handleDelete = async (productId) => {
    if (!window.confirm('Remove this product?')) return;
    await deleteProduct(productId);
    loadProducts();
  };

  return (
    <div className="container admin-products">
      <header>
        <h1>Product management</h1>
        <p>Create, edit, and organize products for Elite Electronics.</p>
      </header>
      {error && <div className="alert alert--danger">{error}</div>}
      <section className="admin-products__form">
        <h2>{editingId ? 'Update product' : 'Add product'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="two-column">
            <label>
              Name
              <input
                required
                value={form.name}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, name: event.target.value }))
                }
              />
            </label>
            <label>
              Brand
              <input
                required
                value={form.brand}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, brand: event.target.value }))
                }
              />
            </label>
            <label>
              Category
              <input
                required
                value={form.category}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, category: event.target.value }))
                }
              />
            </label>
            <label>
              Type
              <input
                required
                value={form.type}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, type: event.target.value }))
                }
              />
            </label>
            <label>
              Price
              <input
                required
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, price: event.target.value }))
                }
              />
            </label>
            <label>
              Stock
              <input
                required
                type="number"
                min="0"
                value={form.stock}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, stock: event.target.value }))
                }
              />
            </label>
          </div>
          <label>
            Description
            <textarea
              required
              value={form.description}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, description: event.target.value }))
              }
            />
          </label>
          <label>
            Image URL
            <input
              value={form.imageUrl || ''}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, imageUrl: event.target.value }))
              }
            />
          </label>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, featured: event.target.checked }))
              }
            />
            Featured product
          </label>
          <label>
            Promo message
            <input
              value={form.promo}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, promo: event.target.value }))
              }
            />
          </label>
          <div className="admin-products__actions">
            <button type="submit" className="btn btn--primary" disabled={loading}>
              {loading ? 'Saving...' : editingId ? 'Update product' : 'Create product'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(blankProduct);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>
      <section className="admin-products__list">
        <h2>Catalog</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Brand</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td>{product.name}</td>
                <td>{product.brand}</td>
                <td>{product.category}</td>
                <td>${product.price.toFixed(2)}</td>
                <td>{product.stock}</td>
                <td>
                  <div className="admin-products__row-actions">
                    <button type="button" onClick={() => handleEdit(product)}>
                      Edit
                    </button>
                    <button type="button" onClick={() => handleDelete(product._id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default AdminProductsPage;
