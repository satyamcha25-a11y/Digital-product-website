
import { Product, User } from "../types";

// 1. UPDATE THIS URL to your actual backend domain when ready
const API_BASE_URL = "https://api.yourdomain.com/v1"; 

const isMockMode = API_BASE_URL.includes("yourdomain.com");

/**
 * Helper to handle API responses
 */
async function handleResponse(response: Response) {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `API Error: ${response.status}`);
  }
  return response.json();
}

/**
 * Helper to get the auth token
 */
function getAuthHeader() {
  const token = localStorage.getItem('futuregen_auth_token');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
}

// --- MOCK IMPLEMENTATION (Used when no real backend is detected) ---
const mockData = {
  getProducts: () => JSON.parse(localStorage.getItem('futuregen_products') || '[]'),
  saveProduct: (p: Product) => {
    const products = mockData.getProducts();
    const idx = products.findIndex((i: Product) => i.id === p.id);
    if (idx > -1) products[idx] = p; else products.push(p);
    localStorage.setItem('futuregen_products', JSON.stringify(products));
    return p;
  },
  deleteProduct: (id: string) => {
    const products = mockData.getProducts().filter((p: Product) => p.id !== id);
    localStorage.setItem('futuregen_products', JSON.stringify(products));
  }
};

export const apiService = {
  async getProducts(): Promise<Product[]> {
    if (isMockMode) return mockData.getProducts();
    const response = await fetch(`${API_BASE_URL}/products`);
    return handleResponse(response);
  },

  async saveProduct(product: Product): Promise<Product> {
    if (isMockMode) return mockData.saveProduct(product);
    const isNew = !product.id || product.id.startsWith('temp_');
    const url = isNew ? `${API_BASE_URL}/products` : `${API_BASE_URL}/products/${product.id}`;
    const response = await fetch(url, {
      method: isNew ? 'POST' : 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(product)
    });
    return handleResponse(response);
  },

  async deleteProduct(id: string): Promise<void> {
    if (isMockMode) return mockData.deleteProduct(id);
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers: { ...getAuthHeader() }
    });
    if (!response.ok) throw new Error('Delete failed');
  },

  async login(email: string, pass: string): Promise<{user: User, token: string}> {
    if (isMockMode) {
      const user = { id: 'u1', name: email.split('@')[0], email, purchasedIds: [], isVerified: true };
      localStorage.setItem('futuregen_auth_token', 'mock_token');
      return { user, token: 'mock_token' };
    }
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password: pass })
    });
    const data = await handleResponse(response);
    if (data.token) localStorage.setItem('futuregen_auth_token', data.token);
    return data;
  },

  async register(name: string, email: string): Promise<{user: User, token: string}> {
    if (isMockMode) {
      const user = { id: 'u2', name, email, purchasedIds: [], isVerified: false };
      return { user, token: 'mock_token' };
    }
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email })
    });
    return handleResponse(response);
  }
};
