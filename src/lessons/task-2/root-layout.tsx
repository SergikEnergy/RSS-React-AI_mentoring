import { NavLink, Outlet, useNavigation } from 'react-router'
import styles from './task-two.module.css'

/*
 * This is the parent route for every page. It draws the header with the navbar, and an <Outlet />
 * where the matching child page appears. The navbar therefore stays on screen while the page
 * below it changes.
 *
 * 1.2.3. Nested routes: a child route is described inside its parent's `children` array. The
 * parent must render an <Outlet /> to show the child. Without the Outlet, the child is never shown.
 *
 * 1.2.5. useNavigation: returns the state of the current navigation, `idle`, `loading` (a loader
 * is running for the new page) or `submitting` (a form action is running). Here it shows a
 * progress text while a loader runs, so the user sees that the app is working.
 *
 * 1.3.1. Link vs NavLink:
 * - <Link> is a plain anchor. It changes the URL without a page reload, and nothing more.
 * - <NavLink> is a Link that knows whether its `to` matches the current URL. When it matches,
 *   it sets `aria-current="page"` and the `isActive` flag. This is used for the highlighted menu item.
 * - NavLink decides "active" by matching the path prefix. "/" would match every page, so the
 *   main link uses the `end` prop: it is active only when the path is exactly "/".
 */
export const RootLayout = () => {
  const navigation = useNavigation()

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <nav className={styles.nav} aria-label="Main navigation">
          <NavLink to="/" end>
            Main
          </NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/help">Help</NavLink>
        </nav>
      </header>

      {navigation.state === 'loading' && <p className={styles.progress}>Loading…</p>}

      <Outlet />
    </div>
  )
}
