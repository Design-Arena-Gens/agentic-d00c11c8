import apiClient from './apiClient';

export async function createOrder(payload) {
  const { data } = await apiClient.post('/orders', payload);
  return data.order;
}

export async function fetchOrders() {
  const { data } = await apiClient.get('/orders');
  return data.orders;
}

export async function fetchAllOrders() {
  const { data } = await apiClient.get('/orders/admin/all');
  return data.orders;
}

export async function updateOrderStatus(orderId, updates) {
  const { data } = await apiClient.put(`/orders/${orderId}/status`, updates);
  return data.order;
}

export async function startCheckout(items, customerEmail, successUrl, cancelUrl) {
  const { data } = await apiClient.post('/payments/checkout', {
    items,
    customerEmail,
    successUrl,
    cancelUrl
  });
  return data;
}
