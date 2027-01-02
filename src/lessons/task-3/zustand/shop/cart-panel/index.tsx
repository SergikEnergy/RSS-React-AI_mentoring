import { useMemo } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { formatPrice } from '../../../utils/format-price'
import { useCartStore } from '../../store/cart-store'
import { useProductsStore } from '../../store/products-store'
import { CartLine } from '../cart-line'
import styles from '../../../shop/cart-panel/index.module.css'

/*
 * Zustand reads in this panel:
 * - useShallow(selector): the selector returns an array. Without useShallow the array is new on
 *   every call, so the component would re-render on every store update. useShallow compares the
 *   array's items one by one. The item objects that did not change keep their reference, so the
 *   result is "equal" and nothing re-renders.
 * - useMemo: Zustand has no memoized derived state, so the joined lines, count and total are
 *   calculated in the component, and recalculated only when the items or the products change.
 */
export const CartPanel = () => {
  const cartItems = useCartStore(useShallow((state) => Object.values(state.items)))
  const products = useProductsStore((state) => state.items)

  const lines = useMemo(
    () =>
      cartItems.flatMap((item) => {
        const product = products.find((candidate) => candidate.id === item.id)
        if (!product) {
          return []
        }
        return [
          {
            product,
            quantity: item.quantity,
            lineTotalCents: product.priceCents * item.quantity,
          },
        ]
      }),
    [cartItems, products],
  )

  const count = lines.reduce((sum, line) => sum + line.quantity, 0)
  const totalCents = lines.reduce((sum, line) => sum + line.lineTotalCents, 0)

  return (
    <aside className={styles.panel} aria-label="Cart">
      <h3>Cart ({count})</h3>

      {lines.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul className={styles.list}>
          {lines.map((line) => (
            <CartLine
              key={line.product.id}
              product={line.product}
              quantity={line.quantity}
              lineTotalCents={line.lineTotalCents}
            />
          ))}
        </ul>
      )}

      <p className={styles.total}>Total: {formatPrice(totalCents)}</p>
    </aside>
  )
}
