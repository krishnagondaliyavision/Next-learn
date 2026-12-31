'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { fetchProductById } from '@/lib/api';
import type { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useHistory } from '@/context/HistoryContext';
import { formatPrice } from '@/utils/cartUtils';
import { Loader } from '@/components/Loader';
import { ErrorState } from '@/components/ErrorState';

export default function ProductDetailPage() {
  const params = useParams();
  const id = typeof params?.id === 'string' ? params.id : '';

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  const { addToCart } = useCart();
  const { addViewedProduct } = useHistory();

  const loadProduct = useCallback(async () => {
    if (!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchProductById(id);
      setProduct(data);
      setSelectedImage(data.images?.[0] || data.thumbnail);
      addViewedProduct(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load product.');
    } finally {
      setIsLoading(false);
    }
  }, [id, addViewedProduct]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  const handleAdd = () => {
    if (!product) return;
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  if (isLoading) return <Loader message="Loading product..." />;
  if (error || !product) {
    return <ErrorState message={error || 'Product not found.'} onRetry={loadProduct} />;
  }

  return (
    <section>
      <p style={{ marginBottom: 12 }}>
        <Link href="/">← Back to Products</Link>
      </p>

      <div className="card detail">
        <div>
          <img src={selectedImage || product.thumbnail} alt={product.title} />
          {product.images.length > 1 && (
            <div className="thumb-row">
              {product.images.map((img) => (
                <img
                  key={img}
                  src={img}
                  alt={product.title}
                  onClick={() => setSelectedImage(img)}
                />
              ))}
            </div>
          )}
        </div>

        <div className="list">
          <span className="muted">{product.category}</span>
          <h1>{product.title}</h1>
          {product.brand && <p className="muted">Brand: {product.brand}</p>}
          <p className="price">{formatPrice(product.price)}</p>
          <p className="rating">
            ★ {product.rating.toFixed(1)} · Stock: {product.stock}
          </p>
          <p>{product.description}</p>
          <div className="controls">
            <button type="button" onClick={handleAdd}>
              {added ? 'Added ✓' : 'Add to Cart'}
            </button>
            <Link href="/cart">
              <button type="button" className="btn-light">
                Go to Cart
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
