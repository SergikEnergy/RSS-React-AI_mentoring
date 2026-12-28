import { RouterProvider } from 'react-router'
import { router } from './router'
import styles from './task-two.module.css'

// Task 2: routing with React Router 8 in data mode. The app is one SPA, with a navbar and pages
// that load mock news from public/mocks/news.json after a SMALL_DELAY of 1500 ms.
export const TaskTwo = () => (
  <section className={styles.task}>
    <h2>Task 2</h2>
    <RouterProvider router={router} />
  </section>
)
