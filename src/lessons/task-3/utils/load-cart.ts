import type { CartState } from '../../../features/cart/cart-state'
import { CART_STORAGE_KEY } from '../constants/cart-storage-key'
import { CART_STORAGE_VERSION } from '../constants/cart-storage-version'

/*
 * 13. Cart persistence, reading side. Saved data comes from outside the app, so it is never trusted:
 * - a parse error or a blocked localStorage gives an empty cart (try/catch),
 * - a different version is ignored (versioning; a migration step could go here),
 * - every line is checked, and invalid lines are dropped one by one.
 * loadCart runs before the first render, because the cart slice uses it as its initial state.
 * The user therefore never sees an empty cart flash before the saved one appears (hydration).
 */
type CartLine = CartState['items'][number]

const emptyCart: CartState = { items: {} }

const isCartLine = (value: unknown): value is CartLine =>
  typeof value === 'object' &&
  value !== null &&
  'id' in value &&
  'quantity' in value &&
  Number.isInteger(value.id) &&
  typeof value.quantity === 'number' &&
  Number.isInteger(value.quantity) &&
  value.quantity > 0

export const loadCart = (): CartState => {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) {
      return emptyCart
    }

    const saved = JSON.parse(raw) as { version?: unknown; items?: unknown }
    if (saved.version !== CART_STORAGE_VERSION || typeof saved.items !== 'object' || !saved.items) {
      return emptyCart
    }

    const items: CartState['items'] = {}
    for (const line of Object.values(saved.items as Record<string, unknown>)) {
      if (isCartLine(line)) {
        items[line.id] = { id: line.id, quantity: line.quantity }
      }
    }
    return { items }
  } catch {
    return emptyCart
  }
}
