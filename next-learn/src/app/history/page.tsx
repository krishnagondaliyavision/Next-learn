'use client';

import Link from 'next/link';
import { useHistory } from '@/context/HistoryContext';
import { formatPrice } from '@/utils/cartUtils';

export default function HistoryPage() {
  const {
    viewedProducts,
    searchHistory,
    removeViewedProduct,
    clearViewedHistory,
    clearSearchHistory,
  } = useHistory();

  return (
    <section>
      <div className="card-row">
        <h1>History</h1>
        {viewedProducts.length > 0 && (
          <button type="button" className="btn-light" onClick={clearViewedHistory}>
            Clear History
          </button>
        )}
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <div className="card-row">
          <h2>Recent Searches</h2>
          {searchHistory.length > 0 && (
            <button type="button" className="btn-light" onClick={clearSearchHistory}>
              Clear Searches
            </button>
          )}
        </div>
        {searchHistory.length === 0 ? (
          <p className="muted">No searches yet.</p>
        ) : (
          <div className="chips">
            {searchHistory.map((q) => (
              <span key={q} className="chip">
                {q}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="list">
        {viewedProducts.length === 0 ? (
          <div className="card center">
            <h3>No viewing history yet</h3>
            <p className="muted">Open any product to save it here.</p>
            <Link href="/">
              <button type="button">Browse Products</button>
            </Link>
          </div>
        ) : (
          viewedProducts.map(({ product, viewedAt }) => (
            <div key={product.id} className="card item">
              <img src={product.thumbnail} alt={product.title} />
              <div className="item-info">
                <Link href={`/products/${product.id}`}>
                  <strong>{product.title}</strong>
                </Link>
                <p className="muted">
                  {formatPrice(product.price)} · ★ {product.rating.toFixed(1)}
                </p>
                <p className="muted">{new Date(viewedAt).toLocaleString()}</p>
              </div>
              <button
                type="button"
                className="btn-red"
                onClick={() => removeViewedProduct(product.id)}
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
