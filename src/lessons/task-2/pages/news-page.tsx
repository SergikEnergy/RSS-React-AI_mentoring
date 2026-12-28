import type { LoaderFunctionArgs } from 'react-router'
import {
  Form,
  Link,
  useLoaderData,
  useLocation,
  useNavigation,
  useSearchParams,
} from 'react-router'
import { fetchNews } from '../api/mock-server'
import styles from '../task-two.module.css'

/*
 * 1.2.5. A loader is a function that loads the data for a route. The router calls it BEFORE the
 * page renders, so the component never has to fetch or show "loading" for its first data.
 * The page reads the result with useLoaderData(). Loaders run on the client here (this app has no SSR).
 *
 * 1.3.3. The search text is read from the URL (`?q=...`), not from useState. The loader gets the
 * `request`, and the request holds the full URL, so the loader can read the query string.
 *
 * 1.3.5. Query parameters (`?q=`) are the right choice for filters and search, because the user
 * can copy or bookmark the URL and get the same list back. A path parameter (`/news/:id`) is for
 * identifying one thing.
 */
export const newsLoader = async ({ request }: LoaderFunctionArgs) => {
  const query = new URL(request.url).searchParams.get('q') ?? ''
  // request.signal is aborted when the user leaves this page, so a slow search cannot
  // overwrite the result of a newer one.
  return fetchNews(query, request.signal)
}

export const NewsPage = () => {
  const news = useLoaderData<typeof newsLoader>()
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const navigation = useNavigation()
  const query = searchParams.get('q') ?? ''

  /*
   * 1.3.4. URL as state. The search box does not keep its own copy of the search text in
   * useState. Submitting the form changes the URL, the loader runs again, and the list follows the
   * URL. If the search text lived in useState too, the two could disagree: for example after
   * Back/Forward, or when a link with `?q=` is opened. The URL is the single source of truth.
   *
   * 1.3.5. <Form method="get"> does not send a request to a server. It builds the URL from the
   * form fields (`/?q=...`) and navigates there, so the browser history gets a new entry.
   *
   * 1.3.5. Preserving query params: the links to the detail page copy `location.search`, so the
   * search is still applied when the user comes back with the "Back to news" link.
   */
  return (
    <section className={styles.page}>
      <h2>Latest news</h2>

      <Form method="get" role="search" className={styles.search}>
        {/* key={query} re-creates the input when the URL changes, so the box always shows the URL value */}
        <input
          key={query}
          name="q"
          type="search"
          placeholder="Search by title"
          defaultValue={query}
          aria-label="Search news by title"
        />
        <button type="submit" className={styles.button} disabled={navigation.state !== 'idle'}>
          Search
        </button>
      </Form>

      {news.length === 0 && <p className={styles.muted}>No news matches “{query}”.</p>}

      <ul className={styles.list}>
        {news.map((item) => (
          <li key={item.id} className={styles.card}>
            <Link to={`/news/${item.id}${location.search}`}>{item.title}</Link>
            <p className={styles.muted}>{item.summary}</p>
            <time className={styles.muted} dateTime={item.publishedAt}>
              {item.publishedAt}
            </time>
          </li>
        ))}
      </ul>
    </section>
  )
}
