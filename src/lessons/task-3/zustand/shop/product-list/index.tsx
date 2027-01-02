import { useEffect } from 'react'
import { useProductsStore } from '../../store/products-store'
import { ProductCard } from '../product-card'
import styles from '../../../shop/product-list/index.module.css'

/*
 * Zustand version of the product list. The component subscribes to two fields of the products
 * store. Each useProductsStore(selector) call re-renders only when the selected value changes.
 */
export const ProductList = () => {
  const items = useProductsStore((state) => state.items)
  const status = useProductsStore((state) => state.status)
  const fetchProducts = useProductsStore((state) => state.fetchProducts)

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  if (status === 'failed') {
    return <p role="alert">Could not load products.</p>
  }
  if (status !== 'succeeded') {
    return <p>Loading products…</p>
  }

  return (
    <ul className={styles.grid}>
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </ul>
  )
}
