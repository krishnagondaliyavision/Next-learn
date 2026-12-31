import { describe, expect, it } from 'vitest';
import { calculateCartCount, calculateCartTotal, formatPrice } from '@/utils/cartUtils';
import type { CartItem } from '@/types';

describe('cartUtils', () => {
  it('returns 0 for an empty cart', () => {
    expect(calculateCartTotal([])).toBe(0);
    expect(calculateCartCount([])).toBe(0);
  });

  it('calculates total price and item count accurately', () => {
    const items = [
      { product: { id: 1, title: 'Phone', price: 500 }, quantity: 2 },
      { product: { id: 2, title: 'Case', price: 25.5 }, quantity: 1 },
    ] as CartItem[];

    expect(calculateCartTotal(items)).toBeCloseTo(1025.5);
    expect(calculateCartCount(items)).toBe(3);
    expect(formatPrice(1025.5)).toBe('$1025.50');
  });
});
