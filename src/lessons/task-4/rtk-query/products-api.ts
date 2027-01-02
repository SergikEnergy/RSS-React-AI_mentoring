import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react'
import { decreaseStock } from '../api/decrease-stock'
import { getProducts } from '../api/get-products'
import { CATEGORIES } from '../constants/categories'
import type { Product } from '../types/product'

/*
 * One createApi per base URL. Here there is one fake backend, so there is one API object. It is
 * registered in src/store/index.ts, which adds its reducer (under reducerPath) and its middleware.
 *
 * fakeBaseQuery runs our fake API functions (queryFn) instead of a real HTTP request. With a real
 * server this would be fetchBaseQuery({ baseUrl: '...' }) and the endpoints would just name a url.
 *
 * Theory 1.3.1, 1.3.2, 1.3.4 and 1.3.5 are answered in the comments below and in the demo.
 */
export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fakeBaseQuery<string>(),
  // Tags are labels on cached data. invalidateTags(tag) marks every entry with that tag as stale.
  tagTypes: ['Product'],
  // How long data stays in the cache after the last component that used it unmounts (seconds).
  keepUnusedDataFor: 60,
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], string>({
      queryFn: async (category) => ({ data: await getProducts(category) }),
      // The list gets a LIST tag, and each product gets its own tag. A mutation can then
      // invalidate one product or the whole list.
      providesTags: (result) =>
        result
          ? [
              { type: 'Product', id: 'LIST' },
              ...result.map((product) => ({ type: 'Product' as const, id: product.id })),
            ]
          : [{ type: 'Product', id: 'LIST' }],
    }),
    sellOne: builder.mutation<Product, number>({
      queryFn: async (id) => {
        try {
          return { data: await decreaseStock(id) }
        } catch (error) {
          return { error: (error as Error).message }
        }
      },
      // No refetch here. The product is changed in every cached list, so the lists stay correct
      // without a network request. Immer updates only the changed item; unchanged lists keep
      // their references.
      onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
        try {
          const { data: updated } = await queryFulfilled
          for (const category of CATEGORIES) {
            dispatch(
              productsApi.util.updateQueryData('getProducts', category, (draft) => {
                const item = draft.find((product) => product.id === updated.id)
                if (item) {
                  item.stock = updated.stock
                }
              }),
            )
          }
        } catch {
          // The failed request is shown by the component that called the mutation.
        }
      },
    }),
  }),
})
