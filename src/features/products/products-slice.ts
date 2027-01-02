import { createSlice } from '@reduxjs/toolkit'
import { fetchProducts } from './fetch-products'
import type { Product } from './product'

/*
 * Products are global client state that is loaded from a server. 1.2.1 Server data is usually kept
 * in a query library (RTK Query, Task 4). This slice is the simple manual version, kept here so
 * students can see the pending, fulfilled and rejected cycle first.
 *
 * Each source file has one named export, so this slice is exported alone. Components read it
 * through selectors (select-products.ts) and never touch the state shape directly.
 */
type ProductsState = {
  items: Product[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
}

const initialState: ProductsState = {
  items: [],
  status: 'idle',
}

export const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.status = 'failed'
      })
  },
})
