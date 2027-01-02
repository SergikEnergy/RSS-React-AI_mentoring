import { selectCartCount } from '../../../../features/cart/select-cart-count'
import { selectCartLines } from '../../../../features/cart/select-cart-lines'
import { selectCartTotalCents } from '../../../../features/cart/select-cart-total'
import { useAppSelector } from '../../../../store/hooks'
import { formatPrice } from '../../utils/format-price'
import { CartLine } from '../cart-line'
import styles from './index.module.css'

/*
 * 8 and 10. Each value has its own selector, and each selector is memoized, so this panel
 * re-renders only when the cart changes. The count and total are calculated from the lines. They
 * are not stored anywhere else.
 */
export const CartPanel = () => {
  const lines = useAppSelector(selectCartLines)
  const count = useAppSelector(selectCartCount)
  const totalCents = useAppSelector(selectCartTotalCents)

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
