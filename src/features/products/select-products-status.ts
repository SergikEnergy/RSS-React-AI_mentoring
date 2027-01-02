import type { RootState } from '../../store'

export const selectProductsStatus = (state: RootState) => state.products.status
