'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useHistory } from '@/context/HistoryContext';
import { formatPrice } from '@/utils/cartUtils';

export default function ProductDetail({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(product.images?.[0] || product.thumbnail);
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
      <Link href="/" className="back-link">
        ← Back to Products
      </Link>

      <div className="detail-card">
        <div className="detail-gallery">
          <img
            src={selectedImage || product.thumbnail}
            alt={product.title}
            className="detail-main-image"
          />
          {product.images.length > 1 && (
            <div className="thumbnail-row">
              {product.images.map((image) => (
                <button
                  key={image}
                  type="button"
                  className={`thumb-btn ${selectedImage === image ? 'active' : ''}`}
                  onClick={() => setSelectedImage(image)}
                >
                  <img src={image} alt={product.title} className="thumb-img" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-info">
          <span className="product-category">{product.category}</span>
          <h1 className="detail-title">{product.title}</h1>
          {product.brand && <p className="detail-brand">Brand: {product.brand}</p>}

          <div className="detail-price-row">
            <span className="detail-price">{formatPrice(product.price)}</span>
            <span className="detail-discount">-{product.discountPercentage}% off</span>
          </div>

          <p className="detail-rating">
            ★ {product.rating.toFixed(1)} / 5 · Stock: {product.stock}
          </p>

          <p className="detail-description">{product.description}</p>

          <div className="detail-actions">
            <button type="button" className="btn btn-primary" onClick={handleAddToCart}>
              {added ? 'Added to Cart ' : 'Add to Cart'}
            </button>
            <Link href="/cart" className="btn btn-outline">
              Go to Cart
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}