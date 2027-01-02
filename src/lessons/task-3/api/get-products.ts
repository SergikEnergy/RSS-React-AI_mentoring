import type { Product } from '../../../features/products/product'
import { SMALL_DELAY } from '../constants/small-delay'

/*
 * Fake backend. Like a real network request, it answers late: it waits SMALL_DELAY milliseconds
 * and then reads the products from public/mocks/products.json.
 *
 * Promises: an async function always returns a Promise. `await` pauses this function until the
 * Promise settles, without blocking the page. If fetch fails, the Promise rejects and the caller
 * (the thunk in fetch-products.ts) turns that into a "failed" status.
 */
export const getProducts = async (): Promise<Product[]> => {
  await new Promise((resolve) => setTimeout(resolve, SMALL_DELAY))

  const response = await fetch('/mocks/products.json')
  if (!response.ok) {
    throw new Error(`Could not load products (${response.status})`)
  }
  return (await response.json()) as Product[]
}
