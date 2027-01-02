import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import { cartSlice } from '../features/cart/cart-slice'
import { productsSlice } from '../features/products/products-slice'
import { selectorDemoSlice } from '../features/selector-demo/selector-demo-slice'
import { saveCart } from '../lessons/task-3/utils/save-cart'
import { productsApi } from '../lessons/task-4/rtk-query/products-api'

/*
 * 1.3.5. configureStore turns on Redux DevTools automatically. In the browser extension you can
 * see every action and the state after it (action history), and jump back and forth in time.
 *
 * 1.3.3. RootState is the type of the whole state and AppDispatch the type of dispatch. Both are
 * read from the store, so they update when a slice is added. The typed hooks in hooks.ts use them.
 *
 * 1.4 (not used in this task, for comparison). A Zustand store is created with create(), with no
 * provider. Its set() merges the changes into the old state, and a selector picks what a
 * component needs. Zustand needs no Provider, so it is simpler to set up. Redux has more
 * boilerplate, but it is the standard for large apps with many slices and built-in devtools.
 *
 * 6. Why Redux Toolkit here: it is already installed, so no dependency is added. RTK Query (Task 4)
 * ships in the same package, which keeps the query layer consistent with the store. Zustand would
 * be a separate library with a different API, which is a fair choice too. The decision is recorded
 * in CHANGELOG.md.
 */
export const store = configureStore({
  reducer: {
    products: productsSlice.reducer,
    cart: cartSlice.reducer,
    selectorDemo: selectorDemoSlice.reducer,
    // Task 4: the RTK Query cache lives under its reducerPath
    [productsApi.reducerPath]: productsApi.reducer,
  },
  // The RTK Query middleware handles caching, timers and tag invalidation for the API
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(productsApi.middleware),
})

// Turns on refetchOnFocus and refetchOnReconnect for RTK Query (Task 4, theory 1.3.2)
setupListeners(store.dispatch)

/*
 * 13. Cart persistence: store.subscribe runs after every action. The cart is written to
 * localStorage only when the cart object itself has changed. Actions for other slices, such as
 * loading products, do not cause a write. (The persist middleware would do the same job.)
 */
let savedCart = store.getState().cart
store.subscribe(() => {
  const cart = store.getState().cart
  if (cart !== savedCart) {
    savedCart = cart
    saveCart(cart)
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
