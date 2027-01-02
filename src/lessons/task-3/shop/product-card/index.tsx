import { cartSlice } from '../../../../features/cart/cart-slice'
import type { Product } from '../../../../features/products/product'
import { useAppDispatch } from '../../../../store/hooks'
import { formatPrice } from '../../utils/format-price'
import styles from './index.module.css'

type ProductCardProps = {
  product: Product
}

// The card does not need React.memo: its parent re-renders only when the product list changes.
export const ProductCard = ({ product }: ProductCardProps) => {
  const dispatch = useAppDispatch()

  return (
    <li className={styles.card}>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className={styles.footer}>
        <span className={styles.price}>{formatPrice(product.priceCents)}</span>
        <button type="button" onClick={() => dispatch(cartSlice.actions.addItem(product.id))}>
          Add to cart
        </button>
      </div>
    </li>
  )
}
