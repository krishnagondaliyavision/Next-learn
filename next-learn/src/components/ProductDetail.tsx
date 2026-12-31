'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useHistory } from '@/context/HistoryContext';
import { formatPrice } from '@/utils/cartUtils';

export default function ProductDetail({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(
    product.images?.[0] || product.thumbnail
  );
  const [added, setAdded] = useState(false);

  const { addToCart } = useCart();
  const { addViewedProduct } = useHistory();

  useEffect(() => {
    addViewedProduct(product);
  }, [product, addViewedProduct]);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <section>
      <Link href="/" className="muted" style={{ display: 'inline-block', marginBottom: 14 }}>
        ← Back to Products
      </Link>

      <div className="card detail">
        <div>
          <img
            src={selectedImage || product.thumbnail}
            alt={product.title}
          />
          {product.images.length > 1 && (
            <div className="thumb-row">
              {product.images.map((image) => (
                <img
                  key={image}
                  src={image}
                  alt={product.title}
                  onClick={() => setSelectedImage(image)}
                  style={{
                    borderColor: selectedImage === image ? '#2563eb' : '#d1d5db',
                  }}
                />
              ))}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span className="chip" style={{ alignSelf: 'flex-start' }}>
            {product.category}
          </span>
          <h1>{product.title}</h1>
          {product.brand && <p className="muted">Brand: {product.brand}</p>}

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="price" style={{ fontSize: 22 }}>
              {formatPrice(product.price)}
            </span>
            <span className="rating">-{product.discountPercentage}% off</span>
          </div>

          <p className="rating">
            ★ {product.rating.toFixed(1)} / 5 · Stock: {product.stock}
          </p>

          <p style={{ lineHeight: 1.5 }}>{product.description}</p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 8 }}>
            <button type="button" onClick={handleAddToCart}>
              {added ? 'Added to Cart ✓' : 'Add to Cart'}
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