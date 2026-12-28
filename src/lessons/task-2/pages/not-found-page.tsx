import { Link } from 'react-router'
import styles from '../task-two.module.css'

/*
 * 1.2.4. A splat route (`path: '*'`) matches every URL that no other route matched, and renders
 * this page. It is the 404 page. It sits inside the root layout, so the navbar stays visible.
 * Routes are ranked by specificity, so the order in the list does not matter: static paths win
 * over `:id` paths, and both win over `*`.
 *
 * 1.2.4. An index route (`index: true`) renders at the parent's path itself ("/" here), with
 * no extra segment. The news list is the index route.
 *
 * The "back" button is a Link to the main page. A button that calls navigate(-1) would leave the
 * app when the page was opened directly from another site, because there is no history.
 */
export const NotFoundPage = () => (
  <section className={styles['not-found']}>
    <p className={styles.code}>404</p>
    <h2>Page not found</h2>
    <p className={styles.muted}>The address you opened does not exist.</p>
    <Link className={styles.button} to="/">
      Back to main page
    </Link>
  </section>
)
