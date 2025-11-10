import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { createOrder, startCheckout } from '../services/orderService';
import './CheckoutPage.css';

function CheckoutPage() {
  const { items, totals, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [shipping, setShipping] = useState({
    line1: '',
    line2: '',
    city: '',
    state: '',
    postalCode: '',
    country: ''
  });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (!items.length) {
    return (
      <div className="container" style={{ padding: '3rem 0' }}>
        <div className="alert alert--danger">
          Your cart is empty. Add products before checking out.
        </div>
      </div>
    );
  }

  const lineItems = items.map((item) => ({
    name: item.name,
    price: item.price,
    quantity: item.quantity,
    images: item.image ? [item.image] : undefined,
    product: item.id
  }));

  const handleCheckout = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await startCheckout(
        lineItems,
        user.email,
        `${window.location.origin}/account/orders`,
        `${window.location.origin}/checkout`
      );

      if (result.url) {
        window.location.href = result.url;
        return;
      }

      await createOrder({
        items: lineItems.map((item) => ({
          product: item.product,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.images?.[0]
        })),
        subtotal: totals.subtotal,
        tax: totals.tax,
        total: totals.total,
        shippingAddress: shipping,
        payment: {
          status: 'paid',
          provider: 'manual',
          transactionId: 'mock'
        }
      });

      clearCart();
      setStatus('success');
      navigate('/account/orders');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container checkout-page">
      <div className="checkout-page__content">
        <h1>Checkout</h1>
        <p>Complete your order and enjoy VIP support from Elite Electronics.</p>
        <form
          className="checkout-page__form"
          onSubmit={(event) => {
            event.preventDefault();
            handleCheckout();
          }}
        >
          <h2>Shipping</h2>
          <div className="form-grid">
            <label>
              Address line 1
              <input
                required
                value={shipping.line1}
                onChange={(event) =>
                  setShipping((prev) => ({ ...prev, line1: event.target.value }))
                }
              />
            </label>
            <label>
              Address line 2
              <input
                value={shipping.line2}
                onChange={(event) =>
                  setShipping((prev) => ({ ...prev, line2: event.target.value }))
                }
              />
            </label>
            <label>
              City
              <input
                required
                value={shipping.city}
                onChange={(event) =>
                  setShipping((prev) => ({ ...prev, city: event.target.value }))
                }
              />
            </label>
            <label>
              State / Province
              <input
                required
                value={shipping.state}
                onChange={(event) =>
                  setShipping((prev) => ({ ...prev, state: event.target.value }))
                }
              />
            </label>
            <label>
              Postal code
              <input
                required
                value={shipping.postalCode}
                onChange={(event) =>
                  setShipping((prev) => ({
                    ...prev,
                    postalCode: event.target.value
                  }))
                }
              />
            </label>
            <label>
              Country
              <input
                required
                value={shipping.country}
                onChange={(event) =>
                  setShipping((prev) => ({ ...prev, country: event.target.value }))
                }
              />
            </label>
          </div>
          <button type="submit" className="btn btn--primary" disabled={loading}>
            {loading ? 'Processing...' : 'Confirm & pay'}
          </button>
          {status === 'success' && (
            <div className="checkout-page__status">
              Order placed! Redirecting to your order history...
            </div>
          )}
          {error && <div className="alert alert--danger">{error}</div>}
        </form>
      </div>
      <aside className="checkout-page__summary">
        <h2>Order summary</h2>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <div className="checkout-page__totals">
          <div>
            <span>Subtotal</span>
            <span>${totals.subtotal.toFixed(2)}</span>
          </div>
            <div>
              <span>Tax</span>
              <span>${totals.tax.toFixed(2)}</span>
            </div>
          <div className="checkout-page__totals-total">
            <span>Total</span>
            <span>${totals.total.toFixed(2)}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default CheckoutPage;
