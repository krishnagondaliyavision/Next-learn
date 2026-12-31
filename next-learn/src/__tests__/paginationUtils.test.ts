import { describe, expect, it } from 'vitest';
import { getTotalPages, paginateItems } from '@/utils/paginationUtils';

describe('paginationUtils', () => {
  it('calculates total pages correctly', () => {
    expect(getTotalPages(0, 8)).toBe(1);
    expect(getTotalPages(10, 8)).toBe(2);
    expect(getTotalPages(16, 8)).toBe(2);
  });

  it('returns the correct slice for a page', () => {
    const list = [1, 2, 3, 4, 5];
    expect(paginateItems(list, 1, 2)).toEqual([1, 2]);
    expect(paginateItems(list, 2, 2)).toEqual([3, 4]);
    expect(paginateItems(list, 3, 2)).toEqual([5]);
  });
});
