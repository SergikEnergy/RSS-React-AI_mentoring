// Uncomment the import and the <TaskThreeZustand /> line below to show the Zustand version instead.
// import { TaskThreeZustand } from './zustand/task-three-zustand'
import { SelectorDemo } from './selector-demo'
import { CartPanel } from './shop/cart-panel'
import { ProductList } from './shop/product-list'
import { ThemeProvider } from './theme/theme-provider'
import { ThemeToggle } from './theme/theme-toggle'
import styles from './task-three.module.css'

/*
 * 12. Why the theme is in Context and the cart is in a store.
 * The theme is one small value that changes rarely and is read by a few components. Context fits
 * that: one provider, and the re-render of every consumer on a change costs little.
 * The cart changes often and is read in parts (count, total, lines) by components that must not
 * re-render for each other's changes. A store with selectors handles that: a component subscribes
 * only to the slice of state it reads. If the cart were in Context, every quantity change would
 * re-render every consumer of that context, including the product list, which does not need it.
 * The justification is also written in CHANGELOG.md.
 *
 * 1.2.1 (server state): the products come from an API. They are global data that many
 * components read, so they are kept in the store with a status. Server state is usually moved into
 * a query library, which is Task 4.
 */
export const TaskThree = () => (
  <section className={styles.task}>
    <h2>Task 3</h2>
    <ThemeProvider>
      <div className={styles.topbar}>
        <h3>Mini-shop</h3>
        <ThemeToggle />
      </div>
      <div className={styles.layout}>
        <ProductList />
        <CartPanel />
      </div>
      <SelectorDemo />
      {/* <TaskThreeZustand /> */}
    </ThemeProvider>
  </section>
)
