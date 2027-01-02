import type { CartState } from '../../../features/cart/cart-state'
import { CART_STORAGE_KEY } from '../constants/cart-storage-key'
import { CART_STORAGE_VERSION } from '../constants/cart-storage-version'

// 13. Cart persistence, writing side. The version is saved next to the items (see load-cart.ts).
// If storage is full or blocked, the cart keeps working in memory, so the error is ignored.
export const saveCart = (cart: CartState) => {
  try {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify({ version: CART_STORAGE_VERSION, items: cart.items }),
    )
  } catch {
    // Nothing to do: the cart is still in memory.
  }
}
