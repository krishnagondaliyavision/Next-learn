'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Product } from '@/types';
import { useDebounce } from '@/hooks/useDebounce';
import { useHistory } from '@/context/HistoryContext';
import { getTotalPages, paginateItems } from '@/utils/paginationUtils';
import { ProductCard } from '@/components/ProductCard';
import { Pagination } from '@/components/Pagination';

type SortOrder = 'default' | 'price-asc' | 'price-desc';

const ITEMS_PER_PAGE = 8;

export default function HomeBrowser({ products, categories }: {
  products: Product[];
  categories: string[];
}) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearch = useDebounce(search, 400);
  const { addSearchQuery } = useHistory();

  useEffect(() => {
    if (debouncedSearch.trim()) {
      addSearchQuery(debouncedSearch);
    }
  }, [debouncedSearch, addSearchQuery]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, category, sortOrder]);

  const filteredProducts = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    let result = products.filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(query);
      const matchesCategory = category === 'all' || product.category === category;
      return matchesSearch && matchesCategory;
    });

    if (sortOrder === 'price-asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price-desc') {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, debouncedSearch, category, sortOrder]);

  const totalPages = getTotalPages(filteredProducts.length, ITEMS_PER_PAGE);
  const paginatedProducts = paginateItems(filteredProducts, currentPage, ITEMS_PER_PAGE);

  const clearFilters = () => {
    setSearch('');
    setCategory('all');
    setSortOrder('default');
    setCurrentPage(1);
  };

  return (
    <section>
      <div className="page-header">
        <h1>Explore Products</h1>
        <p className="subtitle">
          Showing {paginatedProducts.length} of {filteredProducts.length} products
        </p>
      </div>

      <div className="controls-bar">
        <input
          type="text"
          className="input search-input"
          placeholder="Search products by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter by category"
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          className="select"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as SortOrder)}
          aria-label="Sort by price"
        >
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>

        <button type="button" className="btn btn-outline" onClick={clearFilters}>
          Clear
        </button>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="status-box">
          <h3>No products found</h3>
          <p>Try a different search word or reset your filters.</p>
          <button type="button" className="btn btn-primary" onClick={clearFilters}>
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <div className="product-grid">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </>
      )}
    </section>
  );
}