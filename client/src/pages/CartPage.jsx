import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import './CartPage.css';

function CartPage() {
  const { items, updateQuantity, removeItem, totals } = useCart();
  const navigate = useNavigate();

  if (!items.length) {
    return (
      <div className="container cart-page cart-page--empty">
        <h1>Your cart is empty</h1>
        <p>Explore our latest releases and add gadgets to your bag.</p>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => navigate('/products')}
        >
          Browse products
        </button>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <div className="cart-page__items">
        <h1>Shopping cart</h1>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>${item.price.toFixed(2)}</p>
                <div className="cart-page__actions">
                  <label>
                    Qty
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(event) =>
                        updateQuantity(item.id, Number(event.target.value))
                      }
                    />
                  </label>
                  <button type="button" onClick={() => removeItem(item.id)}>
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <aside className="cart-page__summary">
        <h2>Order summary</h2>
        <div className="cart-page__row">
          <span>Subtotal</span>
          <span>${totals.subtotal.toFixed(2)}</span>
        </div>
        <div className="cart-page__row">
          <span>Estimated tax</span>
          <span>${totals.tax.toFixed(2)}</span>
        </div>
        <div className="cart-page__row cart-page__row--total">
          <span>Total</span>
          <span>${totals.total.toFixed(2)}</span>
        </div>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => navigate('/checkout')}
        >
          Proceed to checkout
        </button>
      </aside>
    </div>
  );
}

export default CartPage;
