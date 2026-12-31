'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/utils/cartUtils';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice } =
    useCart();

  if (items.length === 0) {
    return (
      <div className="card center">
        <h2>Your cart is empty</h2>
        <p className="muted">Add some products to see them here.</p>
        <Link href="/">
          <button type="button">Shop Now</button>
        </Link>
      </div>
    );
  }

  return (
    <section>
      <div className="card-row">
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
                className="btn-light"
                onClick={() => updateQuantity(product.id, quantity - 1)}
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                className="btn-light"
                onClick={() => updateQuantity(product.id, quantity + 1)}
              >
                +
              </button>
            </div>
            <span className="price">{formatPrice(product.price * quantity)}</span>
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

      <div className="card" style={{ marginTop: 16 }}>
        <div className="card-row">
          <strong>Total Price</strong>
          <span className="price">{formatPrice(totalPrice)}</span>
        </div>
        <button
          type="button"
          onClick={() => {
            alert('Order placed (demo).');
            clearCart();
          }}
        >
          Checkout
        </button>
      </div>
    </section>
  );
}
