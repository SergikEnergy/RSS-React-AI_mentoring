# Task 4 Data Queries - GitHub Explorer

The online Code Review session follows a clear format. It helps objectively evaluate code quality and the student's engineering independence and conscious use of AI tools, while confirming that the student remains the owner of their codebase.

---

### Step 1. Theoretical Knowledge Evaluation

Server state follows its own rules: it is asynchronous, can become outdated, and belongs to an external source. Without understanding caching, invalidation, and the request lifecycle, it is impossible to build a fast and predictable application. Brief, technically accurate answers supported by the official RTK Query / TanStack Query and Playwright documentation demonstrate the student's engineering maturity and readiness to justify architectural decisions within a team.

#### 1.1. Client State and Server State

1. How does server state differ from client state? Why is it considered an antipattern to store API responses manually in `useState` / a global store?
2. Which problems of manual data loading through `useEffect` + `fetch` do query libraries solve (request deduplication, caching, race conditions, retries, and background updates)?
3. What is stale-while-revalidate, and how does it affect the user experience?

#### 1.2. Caching and Invalidation

1. What is a cache key (query key / cache key), and why must request parameters (search and page) be included in it?
2. How do "stale" and "inactive / unused" data differ? How do `staleTime` and `gcTime` in TanStack Query or `keepUnusedDataFor` in RTK Query relate to them?
3. What is the difference between `refetch` and cache invalidation (`invalidateQueries` / `invalidateTags`)? In which scenarios is each approach appropriate?
4. Which events trigger a request by default (component mounting, window focus, and network recovery), and how can they be configured?
5. How can previous data be preserved during pagination to avoid UI flickering (`placeholderData: keepPreviousData` in TanStack Query or `data` / `currentData` in RTK Query)?

#### 1.3. RTK Query

1. How is the API layer described through `createApi` and `fetchBaseQuery`? Why is it recommended to use one `createApi` instance per base URL?
2. How is RTK Query connected to the store (`reducerPath`, `middleware`), and what is `setupListeners` used for?
3. How do `isLoading` and `isFetching` differ in auto-generated hooks (`useGetXQuery`)?
4. How does the tagging system work: `tagTypes`, `providesTags`, and `invalidatesTags`? How can the cache be invalidated manually through `api.util.invalidateTags`?
5. How is the lifetime of unused cache data configured with `keepUnusedDataFor`, and what are `refetchOnMountOrArgChange` and `skip` used for?

#### 1.4. TanStack Query

1. What are `QueryClient` and `QueryClientProvider` used for? Why should `QueryClient` be created once rather than on every render?
2. How does the `useQuery` hook work (`queryKey`, `queryFn`), and how do the `status` values (`pending | error | success`) differ from the `fetchStatus` values (`fetching | paused | idle`)?
3. How do `queryClient.invalidateQueries` and partial key matching work?
4. How are dependent queries (`enabled`) and data prefetching (`prefetchQuery`) implemented?
5. What debugging capabilities do TanStack Query DevTools provide for inspecting the cache?

### Create inside task folder same example for RTK Query with redux toolkit and same for zustand plus TanStack queries

show how we can manipulate with caching and refresh queries - avoid unnecessary refetch - when data are still same
