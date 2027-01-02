import { useEffect, useState } from 'react'
import { useAppDispatch } from '../../../../store/hooks'
import { decreaseStock } from '../../api/decrease-stock'
import { STALE_TIME_MS } from '../../constants/stale-time-ms'
import { CategorySelect } from '../../shared/category-select'
import { ProductItem } from '../../shared/product-item'
import { productsApi } from '../products-api'
import styles from './index.module.css'

/*
 * RTK Query demo. The same products as the TanStack demo, but the cache lives in the Redux store.
 *
 * Theory 1.3.3: isLoading is true only while the first request has no data yet. isFetching is
 * true for every request, including background refreshes. Here "Updating…" uses isFetching.
 *
 * Theory 1.2.5: while the category changes, the hook keeps the previous data until the new list
 * arrives, so the list does not flicker.
 *
 * Theory 1.3.5 and 1.2.2: refetchOnMountOrArgChange (in seconds) skips the request when the cached
 * data is still fresh, for example when the list is mounted again.
 */
export const RtkQueryDemo = () => {
  const dispatch = useAppDispatch()
  const [category, setCategory] = useState('all')

  const {
    data: products,
    isLoading,
    isFetching,
    fulfilledTimeStamp,
    refetch,
  } = productsApi.useGetProductsQuery(category, {
    refetchOnMountOrArgChange: STALE_TIME_MS / 1000,
  })
  const [sellOne] = productsApi.useSellOneMutation()

  // Runs only when the data reference changes. RTK Query's structural sharing keeps the old
  // reference when a refetch returns the same content, so this line does not log for a same-data
  // refresh.
  useEffect(() => {
    if (products) {
      console.log('[task-4 rtk] data changed', products.length, 'products')
    }
  }, [products])

  // Always sends a request, even when the data is fresh.
  const refreshAlways = () => {
    refetch()
  }

  // Sends a request only when the cached data is older than STALE_TIME_MS. subscribe: false means
  // this call does not keep its own subscription; the hook above still owns the data.
  const refreshIfStale = () => {
    dispatch(
      productsApi.endpoints.getProducts.initiate(category, {
        forceRefetch: STALE_TIME_MS,
        subscribe: false,
      }),
    )
  }

  // Marks every product list as stale. The lists that are on screen refetch at once. Lists that
  // are not on screen are refetched the next time they are used.
  const invalidateLists = () => {
    dispatch(productsApi.util.invalidateTags([{ type: 'Product', id: 'LIST' }]))
  }

  // The mutation updates the cache itself (see onQueryStarted in products-api.ts), so no list is
  // refetched.
  const sell = (id: number) => {
    void sellOne(id)
  }

  // Changes the server only. The cache is not touched, so the screen keeps the old stock.
  const sellOnServer = (id: number) => {
    decreaseStock(id).catch(() => {
      console.log('[task-4 rtk] server refused: sold out')
    })
  }

  return (
    <section className={styles.panel}>
      <h3>RTK Query</h3>
      <CategorySelect value={category} onChange={setCategory} />
      <p className={styles.status}>
        {isLoading ? 'Loading…' : isFetching ? 'Updating in the background…' : 'Up to date'}
        {fulfilledTimeStamp
          ? ` · last fetched ${new Date(fulfilledTimeStamp).toLocaleTimeString()}`
          : ''}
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
      {isLoading ? null : (
        <ul className={styles.list}>
          {products?.map((product) => (
            <ProductItem
              key={product.id}
              product={product}
              onSell={sell}
              onSellOnServer={sellOnServer}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
