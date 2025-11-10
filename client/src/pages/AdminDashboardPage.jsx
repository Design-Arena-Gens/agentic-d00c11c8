import { useEffect, useState } from 'react';
import { fetchAllOrders } from '../services/orderService';
import { fetchMetrics, seedInventory } from '../services/adminService';
import './AdminDashboardPage.css';

function AdminDashboardPage() {
  const [metrics, setMetrics] = useState(null);
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null);
  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    fetchMetrics()
      .then(setMetrics)
      .catch((err) => setError(err.message));
    fetchAllOrders()
      .then(setOrders)
      .catch((err) => setError(err.message));
  }, []);

  const handleSeed = async () => {
    try {
      setSeeding(true);
      await seedInventory();
      const refreshedMetrics = await fetchMetrics();
      setMetrics(refreshedMetrics);
    } catch (err) {
      setError(err.message);
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="container admin-dashboard">
      <header>
        <h1>Admin dashboard</h1>
        <p>Control inventory, monitor performance, and manage the storefront.</p>
        <button type="button" className="btn btn--primary" onClick={handleSeed}>
          {seeding ? 'Seeding inventory...' : 'Seed sample products'}
        </button>
      </header>
      {error && <div className="alert alert--danger">{error}</div>}
      {metrics && (
        <section className="admin-dashboard__metrics">
          <article>
            <span>Products</span>
            <strong>{metrics.productCount}</strong>
          </article>
          <article>
            <span>Orders</span>
            <strong>{metrics.orderCount}</strong>
          </article>
          <article>
            <span>Customers</span>
            <strong>{metrics.userCount}</strong>
          </article>
          <article>
            <span>Total revenue</span>
            <strong>${metrics.totalRevenue.toFixed(2)}</strong>
          </article>
        </section>
      )}
      <section className="admin-dashboard__orders">
        <h2>Recent orders</h2>
        <table>
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
              <th>Placed</th>
            </tr>
          </thead>
          <tbody>
            {orders.slice(0, 10).map((order) => (
              <tr key={order._id}>
                <td>#{order._id.slice(-6)}</td>
                <td>{order.user?.name || 'Guest'}</td>
                <td>${order.total.toFixed(2)}</td>
                <td>{order.status}</td>
                <td>{new Date(order.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default AdminDashboardPage;
