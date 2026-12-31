'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { HistoryEntry, Product } from '@/types';

interface HistoryContextValue {
  viewedProducts: HistoryEntry[];
  searchHistory: string[];
  addViewedProduct: (product: Product) => void;
  addSearchQuery: (query: string) => void;
  removeViewedProduct: (productId: number) => void;
  clearViewedHistory: () => void;
  clearSearchHistory: () => void;
}

const VIEWED_KEY = 'next_learn_viewed_history';
const SEARCH_KEY = 'next_learn_search_history';
const MAX_ITEMS = 20;

const HistoryContext = createContext<HistoryContextValue | undefined>(undefined);

export function HistoryProvider({ children }: { children: ReactNode }) {
  const [viewedProducts, setViewedProducts] = useState<HistoryEntry[]>([]);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedViewed = localStorage.getItem(VIEWED_KEY);
      if (savedViewed) {
        setViewedProducts(JSON.parse(savedViewed) as HistoryEntry[]);
      }
      const savedSearches = localStorage.getItem(SEARCH_KEY);
      if (savedSearches) {
        setSearchHistory(JSON.parse(savedSearches) as string[]);
      }
    } catch {
      setViewedProducts([]);
      setSearchHistory([]);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(VIEWED_KEY, JSON.stringify(viewedProducts));
    } catch {
      return;
    }
  }, [viewedProducts, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(SEARCH_KEY, JSON.stringify(searchHistory));
    } catch {
      return;
    }
  }, [searchHistory, hydrated]);

  const addViewedProduct = useCallback((product: Product) => {
    setViewedProducts((prev) => {
      const filtered = prev.filter((entry) => entry.product.id !== product.id);
      return [
        { product, viewedAt: new Date().toISOString() },
        ...filtered,
      ].slice(0, MAX_ITEMS);
    });
  }, []);

  const addSearchQuery = useCallback((query: string) => {
    const clean = query.trim();
    if (!clean) return;
    setSearchHistory((prev) => {
      const filtered = prev.filter((item) => item.toLowerCase() !== clean.toLowerCase());
      return [clean, ...filtered].slice(0, 10);
    });
  }, []);

  const removeViewedProduct = useCallback((productId: number) => {
    setViewedProducts((prev) => prev.filter((entry) => entry.product.id !== productId));
  }, []);

  const clearViewedHistory = useCallback(() => {
    setViewedProducts([]);
  }, []);

  const clearSearchHistory = useCallback(() => {
    setSearchHistory([]);
  }, []);

  return (
    <HistoryContext.Provider
      value={{
        viewedProducts,
        searchHistory,
        addViewedProduct,
        addSearchQuery,
        removeViewedProduct,
        clearViewedHistory,
        clearSearchHistory,
      }}
    >
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory(): HistoryContextValue {
  const context = useContext(HistoryContext);
  if (!context) {
    throw new Error('useHistory must be used within HistoryProvider');
  }
  return context;
}
