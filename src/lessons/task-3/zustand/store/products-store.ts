import { create } from 'zustand'
import type { Product } from '../../../../features/products/product'
import { getProducts } from '../../api/get-products'

/*
 * Zustand store for the products. There is no Provider: create() returns a hook, and any component
 * can import it. The state and the actions sit in one object. Actions call set(), which merges the
 * new fields into the old state (shallow merge), so a field that is not mentioned stays as it was.
 *
 * The same StrictMode guard as in the Redux thunk: a second call while a request is running does
 * nothing.
 */
type ProductsStore = {
  items: Product[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  fetchProducts: () => Promise<void>
}

export const useProductsStore = create<ProductsStore>()((set, get) => ({
  items: [],
  status: 'idle',
  fetchProducts: async () => {
    if (get().status === 'loading') {
      return
    }
    set({ status: 'loading' })
    try {
      const items = await getProducts()
      set({ items, status: 'succeeded' })
    } catch {
      set({ status: 'failed' })
    }
  },
}))
