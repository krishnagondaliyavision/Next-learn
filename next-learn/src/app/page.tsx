'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchCategories, fetchProducts } from '@/lib/api';
import type { Product } from '@/types';
import { useDebounce } from '@/hooks/useDebounce';
import { useHistory } from '@/context/HistoryContext';
import { getTotalPages, paginateItems } from '@/utils/paginationUtils';
import { ProductCard } from '@/components/ProductCard';
import { Pagination } from '@/components/Pagination';
import { Loader } from '@/components/Loader';
import { ErrorState } from '@/components/ErrorState';

type SortOrder = 'default' | 'price-asc' | 'price-desc';

const ITEMS_PER_PAGE = 8;

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearch = useDebounce(search, 400);
  const { addSearchQuery } = useHistory();

  const loadData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [productsData, categoriesData] = await Promise.all([
        fetchProducts(),
        fetchCategories(),
      ]);
      setProducts(productsData);
      setCategories(categoriesData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch data.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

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

  if (isLoading) return <Loader message="Loading products..." />;
  if (error) return <ErrorState message={error} onRetry={loadData} />;

  return (
    <section>
      <h1>Products</h1>
      <p className="muted">
        Showing {paginatedProducts.length} of {filteredProducts.length} products
      </p>

      <div className="controls">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as SortOrder)}
        >
          <option value="default">Default Sort</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>

        <button type="button" className="btn-light" onClick={clearFilters}>
          Clear
        </button>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="card center">
          <h3>No results found</h3>
          <p className="muted">Try a different search or filter.</p>
          <button type="button" onClick={clearFilters}>
            Reset
          </button>
        </div>
      ) : (
        <>
          <div className="grid">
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
