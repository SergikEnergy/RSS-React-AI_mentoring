import { createAsyncThunk } from '@reduxjs/toolkit'
import { getProducts } from '../../lessons/task-3/api/get-products'

/*
 * A thunk is a Redux action that does async work. RTK dispatches pending, fulfilled or
 * rejected actions by itself, and products-slice.ts reacts to them to track the loading state.
 *
 * `condition` runs before the request. StrictMode runs effects twice in development, so the
 * second dispatch would start a second request. While the first request is loading, the second
 * one is skipped.
 */
export const fetchProducts = createAsyncThunk('products/fetch', () => getProducts(), {
  condition: (_, { getState }) =>
    (getState() as { products: { status: string } }).products.status !== 'loading',
})
