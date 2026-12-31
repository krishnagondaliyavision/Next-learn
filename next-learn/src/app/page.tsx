import HomeBrowser from '@/components/HomeBrowser';
import { fetchCategories, fetchProducts } from '@/lib/api';

export const revalidate = 60; // revalidate this page every 60 seconds

export default async function HomePage() {
  const [products, categories] = await Promise.all([fetchProducts(), fetchCategories()]);
  return <HomeBrowser products={products} categories={categories} />;
}