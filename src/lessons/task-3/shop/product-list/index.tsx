import { useEffect } from 'react'
import { fetchProducts } from '../../../../features/products/fetch-products'
import { selectProducts } from '../../../../features/products/select-products'
import { selectProductsStatus } from '../../../../features/products/select-products-status'
import { useAppDispatch, useAppSelector } from '../../../../store/hooks'
import { ProductCard } from '../product-card'
import styles from './index.module.css'

/*
 * 8. This component reads only the products and their status. It does not read the cart, so
 * adding an item to the cart does not re-render the list.
 */
export const ProductList = () => {
  const dispatch = useAppDispatch()
  const products = useAppSelector(selectProducts)
  const status = useAppSelector(selectProductsStatus)

  // Loads once on mount. StrictMode runs this twice in development; the thunk's condition skips
  // the second request while the first one is loading.
  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  if (status === 'failed') {
    return <p role="alert">Could not load products.</p>
  }
  if (status !== 'succeeded') {
    return <p>Loading products…</p>
  }

  return (
    <ul className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </ul>
  )
}
