# Routing in react

The online Code Review session follows a clear format. It helps objectively evaluate code quality, engineering independence, and conscious use of AI tools, while confirming that the student remains the owner of their codebase.

---

Task includes theoretical questions - provide answers in code comments - by default use react router 8 - but not as a framework - just as a router
Create simple SPA app - with mocks json data for example about news
main page with ten news on it
404 page with any design that contain title, subtitle and back button
navbar in header with navigation links between pages (main, about, help)
Simulate server response with SMALL_DELAY=1500ms
use createBrowserRouter approach
the main idea of this roiting task to show the difference between react router hooks
loader and actions, and error components
skip ssr for this one task - just pay attention to the client side rendering

### 1.1. SPA Routing Fundamentals

1. How does client-side routing in an SPA differ from server-side routing, and what problem does it solve?
2. How does the browser History API work (`pushState`, `replaceState`, and the `popstate` event), and how does a router use it internally?
3. Why may a 404 occur when directly opening a nested URL (for example, `/character/5`) or refreshing the page on a static host, and how can it be fixed (fallback to `index.html`)?

#### 1.2. React Router: Modes and Configuration

1. How do the React Router **declarative**, **data**, and **framework** modes differ? When is each of them appropriate?
2. What is the difference between `BrowserRouter` and `createBrowserRouter` + `RouterProvider`?
3. How are nested routes described, and what role does the `Outlet` component play in a shared layout?
4. What are an index route and a `*` route (splat / catch-all)? How can they be used to implement a 404 page?
5. What are `loader`, route `errorElement` / `ErrorBoundary`, and the `useNavigation` hook used for in data mode?

#### 1.3. Navigation and URL Handling

1. How do `Link` and `NavLink` differ? How does `NavLink` determine a link's active state?
2. In what scenarios should you use programmatic navigation with `useNavigate`, and in what scenarios should you use the `Navigate` component? What does the `replace` option do?
3. What are the `useParams`, `useLocation`, and `useSearchParams` hooks used for? How do path parameters differ from query parameters, and how do you choose between them?
4. Why should the URL be considered a state source (URL as state)? What problems can occur by duplicating this state in `useState`?
5. How do you preserve the current query parameters (page and search) when navigating through `Link` / `NavLink` or `useNavigate` — for example, when opening and closing a detail view?
