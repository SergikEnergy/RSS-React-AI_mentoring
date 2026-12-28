// A fake backend for this lesson. Every call waits SMALL_DELAY milliseconds, like a real network
// request would. The news data is a JSON file in public/mocks/, read with fetch().
//
// Each function gets the request's AbortSignal. React Router aborts that signal when the user
// leaves the page before the request ends, so the wait stops and the old result is ignored.
// This is how the router avoids race conditions between slow and fast navigations.

export const SMALL_DELAY = 1500

export type NewsItem = {
  id: number
  title: string
  summary: string
  publishedAt: string
}

export const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    if (signal.aborted) {
      reject(signal.reason)
      return
    }
    const timer = setTimeout(resolve, ms)
    signal.addEventListener(
      'abort',
      () => {
        clearTimeout(timer)
        reject(signal.reason)
      },
      { once: true },
    )
  })

const readAllNews = async (signal: AbortSignal) => {
  await wait(SMALL_DELAY, signal)
  const response = await fetch('/mocks/news.json', { signal })
  if (!response.ok) {
    throw new Response('Could not load news', { status: response.status })
  }
  return (await response.json()) as NewsItem[]
}

// Returns the news whose title contains the search text. An empty search returns everything.
export const fetchNews = async (query: string, signal: AbortSignal) => {
  const items = await readAllNews(signal)
  const search = query.trim().toLowerCase()
  return items.filter((item) => item.title.toLowerCase().includes(search))
}

// Returns one news item. An unknown id becomes a 404 response, which the error page shows.
export const fetchNewsItem = async (id: number, signal: AbortSignal) => {
  const items = await readAllNews(signal)
  const item = items.find((news) => news.id === id)
  if (!item) {
    throw new Response('News item not found', { status: 404 })
  }
  return item
}
