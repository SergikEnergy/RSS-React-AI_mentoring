import type { RootState } from '../../store'

// 8. Components read the products through this selector, so they re-render only when the list changes.
export const selectProducts = (state: RootState) => state.products.items
