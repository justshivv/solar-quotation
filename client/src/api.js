const BASE = '/api';

async function req(method, path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export const api = {
  // Stats
  getStats: () => req('GET', '/stats'),

  // Items
  getItems: () => req('GET', '/items'),
  createItem: (data) => req('POST', '/items', data),
  updateItem: (id, data) => req('PUT', `/items/${id}`, data),
  deleteItem: (id) => req('DELETE', `/items/${id}`),

  // Customers
  getCustomers: (search = '') => req('GET', `/customers?search=${encodeURIComponent(search)}`),
  getCustomer: (id) => req('GET', `/customers/${id}`),
  createCustomer: (data) => req('POST', '/customers', data),
  updateCustomer: (id, data) => req('PUT', `/customers/${id}`, data),
  deleteCustomer: (id) => req('DELETE', `/customers/${id}`),

  // Quotations
  getQuotations: () => req('GET', '/quotations'),
  getQuotation: (id) => req('GET', `/quotations/${id}`),
  createQuotation: (data) => req('POST', '/quotations', data),
  updateQuotation: (id, data) => req('PUT', `/quotations/${id}`, data),
  deleteQuotation: (id) => req('DELETE', `/quotations/${id}`),
};
