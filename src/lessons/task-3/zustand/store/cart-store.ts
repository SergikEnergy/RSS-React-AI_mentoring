import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

/*
 * The cart in Zustand. The same shape as the Redux cart: an object keyed by product id.
 *
 * Immutability is written by hand here: every action makes new copies of the objects it changes
 * ({ ...state.items }). Redux Toolkit does this with Immer, so the reducer can look mutable.
 *
 * persist (middleware) saves the cart to localStorage. Only `items` is saved (partialize), and the
 * version number lets a later change of the shape be handled in `migrate`.
 */
type CartItem = { id: number; quantity: number }

type CartStore = {
  items: Record<number, CartItem>
  addItem: (id: number) => void
  decreaseItem: (id: number) => void
  removeItem: (id: number) => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: {},
      addItem: (id) =>
        set((state) => {
          const line = state.items[id]
          return {
            items: { ...state.items, [id]: { id, quantity: (line?.quantity ?? 0) + 1 } },
          }
        }),
      decreaseItem: (id) =>
        set((state) => {
          const line = state.items[id]
          if (!line) {
            return state
          }
          const items = { ...state.items }
          if (line.quantity <= 1) {
            delete items[id]
          } else {
            items[id] = { ...line, quantity: line.quantity - 1 }
          }
          return { items }
        }),
      removeItem: (id) =>
        set((state) => {
          const items = { ...state.items }
          delete items[id]
          return { items }
        }),
    }),
    {
      name: 'task-3-zustand-cart',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    },
  ),
)
