import { createSelector } from '@reduxjs/toolkit'
import { selectProducts } from '../products/select-products'
import { selectCartItems } from './select-cart-items'

/*
 * 8 and 10. Derived state: the cart lines join the cart items with the products. The result is
 * calculated, not stored, so it can never go out of sync with the two source slices.
 *
 * createSelector memoizes the result. It runs again only when the items or the products change.
 * A selector that returns a new array or object must be memoized, otherwise every store update
 * would look like a change to the component (see also useShallow, which does the same for
 * selectors without createSelector).
 *
 * Money: lineTotalCents is an integer (price in cents times count), so sums are exact.
 */
export const selectCartLines = createSelector(
  [selectCartItems, selectProducts],
  (items, products) =>
    Object.values(items).flatMap((item) => {
      const product = products.find((candidate) => candidate.id === item.id)
      // A saved id that is no longer in the catalogue is skipped.
      if (!product) {
        return []
      }
      return [
        {
          product,
          quantity: item.quantity,
          lineTotalCents: product.priceCents * item.quantity,
        },
      ]
    }),
)
