# Redux Toolkit vs Zustand

Both libraries are in this repo (`src/lessons/task-3/`): the same mini-shop is built twice, with
Redux Toolkit in `shop/` and `selector-demo/`, and with Zustand in `zustand/`. Compare the two
folders file by file.

## Redux Toolkit

**Pros**

- The standard for large apps with many slices, teams and rules about how state changes.
- Redux DevTools work out of the box: action history, state after each action, time travel.
- Immer removes most immutability mistakes in reducers.
- RTK Query (for server data) and `createAsyncThunk` ship in the same package.
- Strong conventions: every change goes through an action, so it is easy to trace.

**Cons**

- More code for a small feature: a slice, actions, a store and typed hooks.
- More concepts for a beginner: actions, reducers, thunks, selectors, middleware.
- A bigger bundle than Zustand.
- Provider and typed hooks are required (`<Provider store={store}>`, `useAppSelector`).

## Zustand

**Pros**

- Small API: `create()` returns a hook. The state and the actions sit in one object.
- No Provider: any component can import the store.
- Small bundle and little setup.
- `persist` and `devtools` are middleware, added with one wrapper.
- Selectors and `useShallow` give the same control over re-renders as Redux.

**Cons**

- Updates are written by hand: `set()` merges the new fields, and nested objects need explicit
  copies. Mistakes are easier to make.
- Less structure: with many stores and many people, the team must agree on the rules.
- No built-in DevTools until `devtools` middleware is added.
- Derived state (such as the cart total) is not memoized by default. You add `useMemo` or a
  selector function yourself.
- Query data (caching, refetching) needs another library, or your own code.

## Side by side (this task)

| Topic                  | Redux Toolkit                             | Zustand                                       |
| ---------------------- | ----------------------------------------- | --------------------------------------------- |
| Setup                  | `configureStore`, `createSlice`, Provider | `create()`, no Provider                       |
| Update code            | reducers with Immer (`state.x += 1`)      | `set()` with copies (`{ ...state.items }`)    |
| Actions                | `slice.actions.addItem(id)`, dispatched   | plain functions in the store, called directly |
| Derived data           | `createSelector`                          | `useMemo` in the component, or `useShallow`   |
| Persistence            | custom `store.subscribe` (this repo)      | `persist` middleware                          |
| Async                  | `createAsyncThunk`                        | an `async` function in the store              |
| DevTools               | built in                                  | `devtools` middleware                         |
| Query library (Task 4) | RTK Query, same package                   | TanStack Query or your own code               |

## Recommendation

- **Small app, one or two stores, few people**: Zustand. Less code, and the store is easy to read.
- **Large app, many slices and a team that needs strict rules and tracing**: Redux Toolkit.
- **Server data is most of the app**: RTK Query (if you use Redux) or TanStack Query. Keep
  client state in a small store.
- **Theme, language, or other rarely changing values**: Context. Neither store is needed.

For this course the choice is Redux Toolkit for the main shop, because it is already installed and
the later Task 4 uses RTK Query. Zustand is shown side by side so students can compare the two.
The decision is recorded in `CHANGELOG.md`.
