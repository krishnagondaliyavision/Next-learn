import { cookies } from 'next/headers';
import CartClient from '@/components/CartClient';
import { fetchProductById } from '@/lib/api';
import type { CartItem } from '@/types';

export default async function CartPage() {
  const saved = (await cookies()).get('cart')?.value ?? ''; // "1:2,5:1"

  const results = await Promise.all(
    saved.split(',').filter(Boolean).map(async (entry) => {
      const [id, quantity] = entry.split(':');
      try {
        return { product: await fetchProductById(id), quantity: Number(quantity) };
      } catch {
        return null; // skip a product that fails to load
      }
    })
  );
  const items = results.filter((item): item is CartItem => item !== null);

  return <CartClient initialItems={items} />;
}