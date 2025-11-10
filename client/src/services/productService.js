import apiClient from './apiClient';

export async function fetchProducts(params = {}) {
  const { data } = await apiClient.get('/products', { params });
  return data;
}

export async function fetchFeaturedProducts() {
  const { data } = await apiClient.get('/products/featured');
  return data.items;
}

export async function fetchProduct(productId) {
  const { data } = await apiClient.get(`/products/${productId}`);
  return data.product;
}

export async function createProduct(payload) {
  const { data } = await apiClient.post('/products', payload);
  return data.product;
}

export async function updateProduct(productId, payload) {
  const { data } = await apiClient.put(`/products/${productId}`, payload);
  return data.product;
}

export async function deleteProduct(productId) {
  await apiClient.delete(`/products/${productId}`);
}
