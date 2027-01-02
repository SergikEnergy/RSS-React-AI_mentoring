import type { Product } from '../../types/product'
import styles from './index.module.css'

/*
 * One product row. It shows the stock from the cache it was given. The two buttons show two
 * different ways a change can happen:
 * - "Sell one" goes through the mutation, which also updates the cache.
 * - "Sell one on server only" changes the server without touching the cache, as if another shopper
 *   had bought it. The cache keeps the old stock until it is refreshed.
 */
type ProductItemProps = {
  product: Product
  onSell: (id: number) => void
  onSellOnServer: (id: number) => void
}

export const ProductItem = ({ product, onSell, onSellOnServer }: ProductItemProps) => {
  const soldOut = product.stock === 0

  return (
    <li className={styles.item}>
      <div>
        <strong>{product.name}</strong>
        <p>
          {product.category} · ${(product.priceCents / 100).toFixed(2)} · stock {product.stock}
        </p>
      </div>
      <div className={styles.actions}>
        <button type="button" disabled={soldOut} onClick={() => onSell(product.id)}>
          Sell one
        </button>
        <button type="button" disabled={soldOut} onClick={() => onSellOnServer(product.id)}>
          Sell one on server only
        </button>
      </div>
    </li>
  )
}
