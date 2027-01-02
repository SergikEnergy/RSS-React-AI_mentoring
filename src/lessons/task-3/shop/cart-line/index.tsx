import { cartSlice } from '../../../../features/cart/cart-slice'
import type { Product } from '../../../../features/products/product'
import { useAppDispatch } from '../../../../store/hooks'
import { formatPrice } from '../../utils/format-price'
import styles from './index.module.css'

type CartLineProps = {
  product: Product
  quantity: number
  lineTotalCents: number
}

// Quantity changes go through the cart actions. Decreasing the last one removes the line (edge case 9).
export const CartLine = ({ product, quantity, lineTotalCents }: CartLineProps) => {
  const dispatch = useAppDispatch()

  return (
    <li className={styles.line}>
      <div className={styles.info}>
        <strong>{product.name}</strong>
        <span>{formatPrice(lineTotalCents)}</span>
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          aria-label={`Decrease ${product.name}`}
          onClick={() => dispatch(cartSlice.actions.decreaseItem(product.id))}
        >
          −
        </button>
        <span aria-label={`Quantity of ${product.name}`}>{quantity}</span>
        <button
          type="button"
          aria-label={`Increase ${product.name}`}
          onClick={() => dispatch(cartSlice.actions.addItem(product.id))}
        >
          +
        </button>
        <button
          type="button"
          className={styles.remove}
          onClick={() => dispatch(cartSlice.actions.removeItem(product.id))}
        >
          Remove
        </button>
      </div>
    </li>
  )
}
