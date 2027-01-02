import { REQUEST_DELAY } from '../constants/request-delay'
import type { Product } from '../types/product'
import { mockProducts } from './mock-products'

/*
 * Fake backend for "sell one". It lowers the stock of one product by 1 and returns the updated
 * product. It rejects when the product is unknown or sold out, like a real server would with an
 * error status.
 */
export const decreaseStock = async (id: number): Promise<Product> => {
  console.log(`[task-4] network request: sell one (product ${id})`)
  await new Promise((resolve) => setTimeout(resolve, REQUEST_DELAY))

  const product = mockProducts.find((item) => item.id === id)
  if (!product) {
    throw new Error(`Product ${id} not found`)
  }
  if (product.stock === 0) {
    throw new Error(`Product ${id} is sold out`)
  }

  product.stock -= 1
  return { ...product }
}
