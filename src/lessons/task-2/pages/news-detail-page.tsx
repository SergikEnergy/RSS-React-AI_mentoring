import type { LoaderFunctionArgs } from 'react-router'
import { Link, useLoaderData, useLocation, useParams } from 'react-router'
import { fetchNewsItem } from '../api/mock-server'
import styles from '../task-two.module.css'

/*
 * This page is opened from the list at `/news/:id`. The `:id` part is a path parameter.
 *
 * 1.3.3. Path parameters vs query parameters:
 * - Path parameter (`/news/5`): names WHICH item is shown. It is read with useParams() or
 *   params in the loader. A missing id means a different page.
 * - Query parameter (`?q=bike`): changes HOW the list looks (filter, sort, page). It is read with
 *   useSearchParams() or new URL(request.url). Its absence does not change the page itself.
 * Rule of thumb: identity goes in the path, options go in the query string.
 *
 * 1.3.5. Preserving query params on open and close: the link to this page adds `location.search`,
 * and the "Back to news" link adds it again. So the search is kept while the user opens and
 * closes the detail view.
 */
export const newsDetailLoader = async ({ params, request }: LoaderFunctionArgs) => {
  // "abc" becomes NaN, which matches no item and gives a 404 response.
  const id = Number(params.id)
  return fetchNewsItem(id, request.signal)
}

export const NewsDetailPage = () => {
  const item = useLoaderData<typeof newsDetailLoader>()
  const { id } = useParams()
  const location = useLocation()

  return (
    <section className={styles.page}>
      <p className={styles.muted}>News #{id}</p>
      <h2>{item.title}</h2>
      <time className={styles.muted} dateTime={item.publishedAt}>
        {item.publishedAt}
      </time>
      <p>{item.summary}</p>

      <Link className={styles.button} to={{ pathname: '/', search: location.search }}>
        Back to news
      </Link>
    </section>
  )
}
