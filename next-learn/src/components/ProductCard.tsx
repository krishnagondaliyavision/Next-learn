import Link from 'next/link';
import type { Product } from '@/types';
import { formatPrice } from '@/utils/cartUtils';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className="card">
      <img src={product.thumbnail} alt={product.title} loading="lazy" />
      <span className="muted">{product.category}</span>
      <h3>{product.title}</h3>
      <div className="card-row">
        <span className="price">{formatPrice(product.price)}</span>
        <span className="rating">★ {product.rating.toFixed(1)}</span>
      </div>
    </Link>
  );
}
