import type { Product } from '../types/product'

/*
 * The "server database". It lives in memory, so it resets when the page reloads. Only the fake API
 * functions in this folder read and change it. Components never touch it directly: they see the
 * products only through the cache of the query library.
 */
export const mockProducts: Product[] = [
  { id: 1, name: 'Ceramic mug', category: 'kitchen', priceCents: 1299, stock: 12 },
  { id: 2, name: 'Chef knife', category: 'kitchen', priceCents: 4590, stock: 4 },
  { id: 3, name: 'Desk lamp', category: 'office', priceCents: 2450, stock: 7 },
  { id: 4, name: 'Notebook', category: 'office', priceCents: 499, stock: 30 },
  { id: 5, name: 'Folding chair', category: 'outdoor', priceCents: 8900, stock: 3 },
  { id: 6, name: 'Camping lantern', category: 'outdoor', priceCents: 1850, stock: 9 },
]
