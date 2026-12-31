export function getTotalPages(totalItems: number, itemsPerPage: number): number {
  if (itemsPerPage <= 0) return 1;
  return Math.max(1, Math.ceil(totalItems / itemsPerPage));
}

export function paginateItems<T>(items: T[], currentPage: number, itemsPerPage: number): T[] {
  const start = (currentPage - 1) * itemsPerPage;
  return items.slice(start, start + itemsPerPage);
}
