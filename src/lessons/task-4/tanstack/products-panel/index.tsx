import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { decreaseStock } from '../../api/decrease-stock'
import { STALE_TIME_MS } from '../../constants/stale-time-ms'
import { CategorySelect } from '../../shared/category-select'
import { ProductItem } from '../../shared/product-item'
import type { Product } from '../../types/product'
import { useCategoryStore } from '../../zustand/use-category-store'
import { productsQueryOptions } from '../products-query-options'
import styles from './index.module.css'

/*
 * TanStack Query for the server data, Zustand for the category the user picked (client state).
 *
 * Theory 1.4.2: status is about the data (pending, error, success). fetchStatus is about the
 * request (fetching, paused, idle). isPending means "no data yet"; isFetching means "a request is
 * running now", which can also happen while data is already shown.
 *
 * Theory 1.2.5: placeholderData: keepPreviousData keeps the last list on screen while the list for
 * the new category loads.
 */
export const ProductsPanel = () => {
  const category = useCategoryStore((state) => state.category)
  const setCategory = useCategoryStore((state) => state.setCategory)
  const queryClient = useQueryClient()

  const {
    data: products,
    isPending,
    isFetching,
    dataUpdatedAt,
    refetch,
  } = useQuery({
    ...productsQueryOptions(category),
    staleTime: STALE_TIME_MS,
    placeholderData: keepPreviousData,
  })

  // Runs only when the data reference changes. TanStack Query's structural sharing keeps the old
  // reference when a refetch returns the same content, so a same-data refresh does not log here.
  useEffect(() => {
    if (products) {
      console.log('[task-4 tanstack] data changed', products.length, 'products')
    }
  }, [products])

  const sell = useMutation({
    mutationFn: decreaseStock,
    // No refetch. Every cached product list gets the new product. setQueriesData with the key
    // ['products'] matches all the category lists.
    onSuccess: (updated: Product) => {
      queryClient.setQueriesData<Product[]>({ queryKey: ['products'] }, (old) =>
        old?.map((product) => (product.id === updated.id ? updated : product)),
      )
    },
  })

  // Always sends a request, even when the data is fresh.
  const refreshAlways = () => {
    void refetch()
  }

  // Sends a request only when the cached data is older than STALE_TIME_MS. If the data is
  // fresh, fetchQuery returns the cached value and the network is not used.
  const refreshIfStale = () => {
    void queryClient.fetchQuery({ ...productsQueryOptions(category), staleTime: STALE_TIME_MS })
  }

  // Marks every product list as stale. The lists on screen refetch at once; the others refetch
  // the next time they are used.
  const invalidateLists = () => {
    void queryClient.invalidateQueries({ queryKey: ['products'] })
  }

  // Changes the server only. The cache is not touched, so the screen keeps the old stock.
  const sellOnServer = (id: number) => {
    decreaseStock(id).catch(() => {
      console.log('[task-4 tanstack] server refused: sold out')
    })
  }

  return (
    <section className={styles.panel}>
      <h3>TanStack Query + Zustand</h3>
      <CategorySelect value={category} onChange={setCategory} />
      <p className={styles.status}>
        {isPending ? 'Loading…' : isFetching ? 'Updating in the background…' : 'Up to date'}
        {dataUpdatedAt ? ` · last fetched ${new Date(dataUpdatedAt).toLocaleTimeString()}` : ''}
      </p>
      <div className={styles.actions}>
        <button type="button" onClick={refreshAlways}>
          Refresh (always)
        </button>
        <button type="button" onClick={refreshIfStale}>
          Refresh if older than 30 s
        </button>
        <button type="button" onClick={invalidateLists}>
          Invalidate lists
        </button>
      </div>
      {isPending ? null : (
        <ul className={styles.list}>
          {products?.map((product) => (
            <ProductItem
              key={product.id}
              product={product}
              onSell={(id) => sell.mutate(id)}
              onSellOnServer={sellOnServer}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
