import type { Product } from '../../../../../features/products/product'
import { formatPrice } from '../../../utils/format-price'
import { useCartStore } from '../../store/cart-store'
import styles from '../../../shop/product-card/index.module.css'

type ProductCardProps = {
  product: Product
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const addItem = useCartStore((state) => state.addItem)

  return (
    <li className={styles.card}>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className={styles.footer}>
        <span className={styles.price}>{formatPrice(product.priceCents)}</span>
        <button type="button" onClick={() => addItem(product.id)}>
          Add to cart
        </button>
      </div>
    </li>
  )
}
