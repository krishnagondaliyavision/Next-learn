import type { Product } from '@/types';

const BASE_URL = 'https://dummyjson.com';

async function getJson<Time>(path: string, message: string): Promise<Time> {
  const response = await fetch(`${BASE_URL}${path}`, {
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) {
    throw new Error(message);
  }
  return (await response.json()) as Time;
}

export async function fetchProducts(): Promise<Product[]> {
  const data = await getJson<{ products: Product[] }>('/products?limit=0', 'Failed to load products.');
  return data.products;
}

export function fetchProductById(id: string): Promise<Product> {
  return getJson<Product>(`/products/${id}`, 'Product not found.');
}

export function fetchCategories(): Promise<string[]> {
  return getJson<string[]>('/products/category-list', 'Failed to load categories.');
}