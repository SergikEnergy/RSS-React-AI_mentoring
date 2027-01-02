import type { Product } from '../../../../../features/products/product'
import { formatPrice } from '../../../utils/format-price'
import { useCartStore } from '../../store/cart-store'
import styles from '../../../shop/cart-line/index.module.css'

type CartLineProps = {
  product: Product
  quantity: number
  lineTotalCents: number
}

// Actions come straight from the store. Calling them updates the store; nothing is dispatched.
export const CartLine = ({ product, quantity, lineTotalCents }: CartLineProps) => {
  const addItem = useCartStore((state) => state.addItem)
  const decreaseItem = useCartStore((state) => state.decreaseItem)
  const removeItem = useCartStore((state) => state.removeItem)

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
          onClick={() => decreaseItem(product.id)}
        >
          −
        </button>
        <span aria-label={`Quantity of ${product.name}`}>{quantity}</span>
        <button
          type="button"
          aria-label={`Increase ${product.name}`}
          onClick={() => addItem(product.id)}
        >
          +
        </button>
        <button type="button" className={styles.remove} onClick={() => removeItem(product.id)}>
          Remove
        </button>
      </div>
    </li>
  )
}
