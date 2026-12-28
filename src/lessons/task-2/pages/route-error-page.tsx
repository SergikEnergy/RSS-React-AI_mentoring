import { isRouteErrorResponse, Link, useRouteError } from 'react-router'
import styles from '../task-two.module.css'

/*
 * 1.2.5. errorElement: when a loader, action or render throws, the router shows the element set
 * in `errorElement` instead of the page. It is set on the route whose loader failed, so only the
 * page area is replaced and the navbar stays. The same element is also set on the root route as
 * a safety net for errors the child routes did not catch.
 *
 * useRouteError() returns the thrown value. A thrown Response (for example, the 404 from
 * fetchNewsItem) is detected with isRouteErrorResponse(). A thrown Error is an unexpected bug.
 *
 * Note: this is a routing error element, not a React Error Boundary. Task 1 explains why an
 * Error Boundary needs a class component. The router catches errors from loaders and actions,
 * so it does not need a class for those.
 */
export const RouteErrorPage = () => {
  const error = useRouteError()

  if (isRouteErrorResponse(error)) {
    return (
      <section className={styles['not-found']}>
        <p className={styles.code}>{error.status}</p>
        <h2>{error.status === 404 ? 'Page not found' : 'Request failed'}</h2>
        <p className={styles.muted}>{error.statusText || String(error.data)}</p>
        <Link className={styles.button} to="/">
          Back to main page
        </Link>
      </section>
    )
  }

  const message = error instanceof Error ? error.message : 'Something went wrong.'
  return (
    <section className={styles['not-found']}>
      <h2>Unexpected error</h2>
      <p role="alert" className={styles.error}>
        {message}
      </p>
      <Link className={styles.button} to="/">
        Back to main page
      </Link>
    </section>
  )
}
