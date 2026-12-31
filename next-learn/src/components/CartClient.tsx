'use client';

import Link from 'next/link';
import { useState, SubmitEvent } from 'react';
import { useCart } from '@/context/CartContext';
import {
  calculateCartCount,
  calculateCartTotal,
  formatPrice,
} from '@/utils/cartUtils';
import type { CartItem } from '@/types';

export default function CartClient({ initialItems }: { initialItems: CartItem[] }) {
  const { items: savedItems, removeFromCart, updateQuantity, clearCart, hydrated } = useCart();
  const items = hydrated ? savedItems : initialItems;
  const totalItems = calculateCartCount(items);
  const totalPrice = calculateCartTotal(items);
  const [showForm, setShowForm] = useState(false);
  const [orderDone, setOrderDone] = useState(false);

  const handleBuy = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    clearCart();
    setOrderDone(true);
  };

  if (orderDone) {
    return (
      <section className="card center">
        <p className="msg msg-ok">Order placed successfully!</p>
        <div style={{ marginTop: 14 }}>
          <Link href="/">
            <button type="button">Continue Shopping</button>
          </Link>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="card center">
        <h2>Your cart is empty</h2>
        <p className="muted" style={{ margin: '8px 0 14px' }}>
          Browse products and add items you like.
        </p>
        <Link href="/">
          <button type="button">Shop Now</button>
        </Link>
      </section>
    );
  }

  return (
    <section>
      <div className="cart-header">
        <h1>Cart ({totalItems})</h1>
        <button type="button" className="btn-light" onClick={clearCart}>
          Clear Cart
        </button>
      </div>

      <div className="list">
        {items.map(({ product, quantity }) => (
          <div key={product.id} className="card item">
            <img src={product.thumbnail} alt={product.title} />

            <div className="item-info">
              <Link href={`/products/${product.id}`}>
                <strong>{product.title}</strong>
              </Link>
              <p className="muted">{formatPrice(product.price)} each</p>
            </div>

            <div className="qty">
              <button
                type="button"
                onClick={() => updateQuantity(product.id, quantity - 1)}
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => updateQuantity(product.id, quantity + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <p className="price">{formatPrice(product.price * quantity)}</p>

            <button
              type="button"
              className="btn-red"
              onClick={() => removeFromCart(product.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="checkout-card">
        <div className="card-row">
          <strong>Total Price</strong>
          <strong className="price">{formatPrice(totalPrice)}</strong>
        </div>

        {showForm ? (
          <form className="form" style={{ maxWidth: '100%', margin: 0 }} onSubmit={handleBuy}>
            <input placeholder="Full name" required />
            <input placeholder="Address" required />
            <button type="submit" className="btn-full">
              Confirm Order
            </button>
            <button
              type="button"
              className="btn-light btn-full"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </form>
        ) : (
          <button
            type="button"
            className="btn-full"
            onClick={() => setShowForm(true)}
          >
            Buy Now
          </button>
        )}
      </div>
    </section>
  );
}