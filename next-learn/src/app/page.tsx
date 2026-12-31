import HomeBrowser from '@/components/HomeBrowser';
import { fetchCategories, fetchProducts } from '@/lib/api';

export const dynamic = 'force-dynamic'; 

export default async function HomePage() {
  const [products, categories] = await Promise.all([fetchProducts(), fetchCategories()]);
  return <HomeBrowser products={products} categories={categories} />;
}