import { notFound } from 'next/navigation';
import ProductDetail from '@/components/ProductDetail';
import type { Product } from '@/types';

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await fetch(`https://dummyjson.com/products/${id}`, { cache: 'no-store' });
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error('Failed to load product.');
  const product: Product = await res.json();

  return <ProductDetail key={product.id} product={product} />;
}
