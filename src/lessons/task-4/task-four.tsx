import { RtkQueryDemo } from './rtk-query/rtk-query-demo'
import { TanstackQueryDemo } from './tanstack/tanstack-query-demo'
import styles from './task-four.module.css'

/*
 * Task 4: the same product list loaded by two query libraries. Both show the cache in action:
 * - a request happens only on the first load or when the data is older than 30 seconds
 * - "Refresh if older than 30 s" skips the network while the data is still fresh
 * - "Sell one" updates the cached stock without a refetch
 * - "Sell one on server only" changes the server; only a refresh brings the new stock
 * - "Invalidate lists" marks the lists stale and refetches the ones on screen
 *
 * Open the console to see [task-4] lines only for real network requests.
 */
export const TaskFour = () => (
  <section className={styles.task}>
    <h2>Task 4 · Data queries</h2>
    <div className={styles.layout}>
      <RtkQueryDemo />
      <TanstackQueryDemo />
    </div>
  </section>
)
