import apiClient from './apiClient';

export async function fetchMetrics() {
  const { data } = await apiClient.get('/admin/metrics');
  return data.metrics;
}

export async function seedInventory() {
  const { data } = await apiClient.post('/admin/seed');
  return data;
}
