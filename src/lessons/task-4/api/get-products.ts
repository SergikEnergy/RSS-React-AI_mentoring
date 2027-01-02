import { REQUEST_DELAY } from '../constants/request-delay'
import type { Product } from '../types/product'
import { mockProducts } from './mock-products'

/*
 * Fake backend for the product list. It waits REQUEST_DELAY ms, like a real network request, and
 * then answers with the products of one category ('all' returns every product).
 *
 * Each answer holds new objects (the spread makes copies), as a real server would send new JSON
 * every time. So the query libraries cannot rely on object identity to see that nothing changed:
 * they must compare the data. Their structural sharing does this and keeps the old references
 * when the content is the same.
 *
 * The console line shows every request that really reaches the "server". Compare it with the
 * cache hits, which print nothing.
 */
export const getProducts = async (category: string): Promise<Product[]> => {
  console.log(`[task-4] network request: products (${category})`)
  await new Promise((resolve) => setTimeout(resolve, REQUEST_DELAY))

  return mockProducts
    .filter((product) => category === 'all' || product.category === category)
    .map((product) => ({ ...product }))
}
