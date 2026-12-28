import styles from '../task-two.module.css'

/*
 * A static page. It has no loader, so the router renders it at once.
 * Navigation here uses the navbar in root-layout.tsx: a <NavLink> does a client-side navigation,
 * so the page changes with no full reload and the navbar stays in place.
 */
export const AboutPage = () => (
  <section className={styles.page}>
    <h2>About</h2>
    <p>
      This is a small single-page app. The router reads the address bar and shows the matching page,
      so the browser never loads a new HTML page while you move around.
    </p>
  </section>
)
