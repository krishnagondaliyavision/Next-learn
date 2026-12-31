'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { useCart } from '@/context/CartContext';
import { calculateCartCount, calculateCartTotal } from '@/utils/cartUtils';
import type { CartItem } from '@/types';
import { formatPrice } from '@/utils/cartUtils';

export default function CartClient({ initialItems }: { initialItems: CartItem[] }) {
  const { items: savedItems, removeFromCart, updateQuantity, clearCart, hydrated } = useCart();
  const items = hydrated ? savedItems : initialItems; // server data first
  const totalItems = calculateCartCount(items);
  const totalPrice = calculateCartTotal(items);
  const [showForm, setShowForm] = useState(false);
  const [orderDone, setOrderDone] = useState(false);

  const handleBuy = (e: FormEvent) => {
    e.preventDefault();
    clearCart();
    setOrderDone(true);
  };

  if (orderDone) {
    return (
      <div className="status-box">
        <h2>Order placed successfully!</h2>
        <Link href="/">Continue Shopping</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <section className="status-box">
        <h2>Your cart is empty</h2>
        <p>Browse products and add items you like.</p>
        <Link href="/" className="btn btn-primary">
          Shop Now
        </Link>
      </section>
    );
  }

  return (
    <section>
      <div className="page-header row-between">
        <div>
          <h1>Shopping Cart</h1>
          <p className="subtitle">{totalItems} item(s) in your cart</p>
        </div>
        <button type="button" className="btn btn-outline" onClick={clearCart}>
          Clear Cart
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-list">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="cart-item">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="cart-item-image"
              />
              <div className="cart-item-info">
                <Link href={`/products/${product.id}`} className="cart-item-title">
                  {product.title}
                </Link>
                <p className="cart-item-price">{formatPrice(product.price)} each</p>
              </div>
              <div className="qty-controls">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => updateQuantity(product.id, quantity - 1)}
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="qty-value">{quantity}</span>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => updateQuantity(product.id, quantity + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <div className="cart-item-subtotal">
                {formatPrice(product.price * quantity)}
              </div>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => removeFromCart(product.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Total Items</span>
            <span>{totalItems}</span>
          </div>
          <div className="summary-row total-row">
            <span>Total Price</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          {showForm ? (
            <form onSubmit={handleBuy} style={{ display: 'grid', gap: 10 }}>
              <input className="input" placeholder="Full name" required />
              <input className="input" placeholder="Address" required />
              <button type="submit" className="btn btn-primary">Confirm Order</button>
              <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>
                Cancel
              </button>
            </form>
          ) : (
            <button type="button" className="btn btn-primary full-width" onClick={() => setShowForm(true)}>
              Buy Now
            </button>
          )}
        </aside>
      </div>
    </section>
  );
}