import { createBrowserRouter } from 'react-router'
import { AboutPage } from './pages/about-page'
import { helpAction, HelpPage } from './pages/help-page'
import { newsDetailLoader, NewsDetailPage } from './pages/news-detail-page'
import { newsLoader, NewsPage } from './pages/news-page'
import { NotFoundPage } from './pages/not-found-page'
import { RouteErrorPage } from './pages/route-error-page'
import { RootLayout } from './root-layout'

/*
 * Theory answers for this file.
 *
 * 1.1.1. Server-side routing: every URL is a request to the server, which answers with a full HTML
 * page. Each click loads the whole page again. Client-side routing: the server sends one
 * index.html and the JS bundle once. The router reads the URL and renders the matching React
 * components. Clicks change the view with no reload, so state such as the search box survives
 * and the app feels fast. It solves the "every click reloads" problem.
 *
 * 1.1.2. history.pushState(state, '', url) changes the address bar and adds a history entry,
 * with no request. history.replaceState does the same but replaces the current entry.
 * When the user presses Back or Forward, the browser fires `popstate`. The router listens to it,
 * reads window.location, and renders the matching route. A <Link> click calls pushState for you
 * and stops the browser's normal navigation.
 *
 * 1.1.3. Opening /news/5 directly, or refreshing there, makes the browser request /news/5 from the
 * server. A static host has only index.html at /, so it returns 404: the router runs only in the
 * JS that the server never sends for that path. Fix: configure the host to serve index.html for
 * every unknown path (a "fallback" or "rewrite" rule). Dev servers such as Rsbuild do this by default.
 *
 * 1.2.1. Declarative mode (BrowserRouter + <Routes> in JSX): simplest, no loaders or actions.
 * Data mode (createBrowserRouter + RouterProvider, used here): routes are objects that can have
 * loader, action, errorElement and HydrateFallback. Use it when pages load data, submit forms or
 * show error pages. Framework mode (file-based routes with SSR and code splitting built in): for
 * a full app. This task uses React Router as a router only, so framework mode is not used.
 *
 * 1.2.2. BrowserRouter is a component that wraps the tree, and it only routes by rendering. It has
 * no data APIs. createBrowserRouter builds a router object from route objects outside React, and
 * RouterProvider renders it. Only the second supports loader, action and errorElement.
 */

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    // Safety net: an error that no child route catches replaces the whole layout.
    errorElement: <RouteErrorPage />,
    children: [
      // 1.2.4. Index route: renders at "/" itself.
      {
        index: true,
        element: <NewsPage />,
        loader: newsLoader,
      },
      {
        path: 'news/:id',
        element: <NewsDetailPage />,
        loader: newsDetailLoader,
        // The error page is shown inside the layout, so the navbar stays.
        errorElement: <RouteErrorPage />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: 'help',
        element: <HelpPage />,
        action: helpAction,
      },
      // 1.2.4. Splat route: matches every other URL, so it is the 404 page.
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
])
