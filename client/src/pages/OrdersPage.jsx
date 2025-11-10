import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { fetchOrders } from '../services/orderService';
import './OrdersPage.css';

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders()
      .then(setOrders)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="container orders-page">
      <header>
        <h1>Order history</h1>
        <p>Track your purchases, shipping progress, and download invoices.</p>
      </header>
      {error && <div className="alert alert--danger">{error}</div>}
      <div className="orders-page__grid">
        {orders.map((order) => (
          <article key={order._id} className="orders-page__card">
            <div className="orders-page__header">
              <div>
                <span>Order #{order._id.slice(-6)}</span>
                <strong>${order.total.toFixed(2)}</strong>
              </div>
              <div>
                <span>{dayjs(order.createdAt).format('MMM D, YYYY')}</span>
                <span className={`status status--${order.status}`}>
                  {order.status}
                </span>
              </div>
            </div>
            <ul>
              {order.items.map((item) => (
                <li key={item.product}>
                  {item.name} × {item.quantity}{' '}
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}

export default OrdersPage;
