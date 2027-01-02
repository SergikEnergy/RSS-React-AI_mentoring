import { ThemeProvider } from '../theme/theme-provider'
import { ThemeToggle } from '../theme/theme-toggle'
import { CartPanel } from './shop/cart-panel'
import { ProductList } from './shop/product-list'
import styles from '../task-three.module.css'

/*
 * The same mini-shop as the Redux version, built with Zustand. Compare the two folders file by
 * file: the UI is the same, and only the state code changes.
 *
 * There is no Provider around the shop for the stores. ThemeProvider is kept, because the theme is
 * a Context value in both versions (see the theme notes in ../task-three.tsx). Theory is in
 * docs/task-3/redux-toolkit-vs-zustand.md.
 */
export const TaskThreeZustand = () => (
  <section className={styles.task}>
    <h2>Task 3 · Zustand</h2>
    <ThemeProvider>
      <div className={styles.topbar}>
        <h3>Mini-shop (Zustand)</h3>
        <ThemeToggle />
      </div>
      <div className={styles.layout}>
        <ProductList />
        <CartPanel />
      </div>
    </ThemeProvider>
  </section>
)
