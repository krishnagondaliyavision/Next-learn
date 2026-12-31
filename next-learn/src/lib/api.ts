import type { Product } from '@/types';

const BASE_URL = 'https://dummyjson.com';

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(`${BASE_URL}/products?limit=0`, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error('Failed to load products.');
  }
  const data = await response.json();
  return data.products as Product[];
}

export async function fetchProductById(id: string): Promise<Product> {
  const response = await fetch(`${BASE_URL}/products/${id}`, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error('Product not found.');
  }
  return (await response.json()) as Product;
}

export async function fetchCategories(): Promise<string[]> {
  const response = await fetch(`${BASE_URL}/products/category-list`, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error('Failed to load categories.');
  }
  return (await response.json()) as string[];
}