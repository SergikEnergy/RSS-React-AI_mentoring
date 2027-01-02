import { createSelector } from '@reduxjs/toolkit'
import { selectCartLines } from './select-cart-lines'

// 10. The number of items in the cart, derived from the lines.
export const selectCartCount = createSelector([selectCartLines], (lines) =>
  lines.reduce((sum, line) => sum + line.quantity, 0),
)
