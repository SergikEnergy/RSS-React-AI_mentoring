import { QueryClient } from '@tanstack/react-query'
import { STALE_TIME_MS } from '../constants/stale-time-ms'

/*
 * The QueryClient holds the cache. It is created once, here at module load, and not inside a
 * component. A new client on every render would start with an empty cache each time.
 *
 * staleTime is set for every query: data younger than 30 seconds is fresh and is not refetched on
 * mount or window focus (theory 1.2.2 and 1.2.4).
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: STALE_TIME_MS,
    },
  },
})
