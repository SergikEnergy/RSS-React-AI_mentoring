import { createSelector } from '@reduxjs/toolkit'
import { selectCartLines } from './select-cart-lines'

// 10. The total is derived from the lines, not stored. Integer cents keep the sum exact.
export const selectCartTotalCents = createSelector([selectCartLines], (lines) =>
  lines.reduce((sum, line) => sum + line.lineTotalCents, 0),
)
