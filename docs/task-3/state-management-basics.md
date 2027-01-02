# State management basics

A short theory sheet for Task 3. Each answer is a few sentences, with the Redux Toolkit (RTK)
example from this repo.

## Kinds of state

- **Local state**: used by one component, for example whether a dropdown is open. Use `useState`.
- **Global client state**: shared by many components and not stored on a server. Examples: the
  cart, the theme. Use Context (rarely changing values) or a store (often changing values).
- **Server state**: a copy of data that lives on a server, such as the product list. It has
  loading, error and caching problems of its own. Use a query library (RTK Query, Task 4).

## Flux flow (one-way data flow)

```
  user event  ->  action  ->  reducer (pure function)  ->  new state  ->  UI re-renders
     ^                                                                       |
     +-----------------------------------------------------------------------+
```

- The UI never changes the state directly. It **dispatches an action** such as
  `addItem(3)`.
- The **reducer** computes the next state from the old state and the action. It has no side
  effects and returns the same result for the same input.
- The UI **subscribes** to the parts of the state it reads and re-renders when they change.

Flux is the pattern. Redux is one implementation of it. Zustand follows the same idea with
`set()` instead of actions and reducers.

## The three principles of Redux

1. **Single source of truth**: one store holds the whole state.
2. **State is read-only**: the only way to change it is to dispatch an action.
3. **Changes are made with pure functions**: reducers take the old state and an action, and
   return the new state.

## Why Redux Toolkit is the standard way to use Redux

- `configureStore` sets up the store with Redux DevTools and the thunk middleware.
- `createSlice` creates the reducer and the action creators together, so they cannot drift apart.
- Immer lets reducers write `state.items[id].quantity += 1`. Immer turns that into a new immutable
  object.
- `createAsyncThunk` handles pending, fulfilled and rejected states for async work.
- The typed hooks (`useAppSelector`, `useAppDispatch`) give the right types everywhere.

## Immutability

A component re-renders when a reference changes. If a reducer mutates the old object in place, the
reference stays the same, React does not see a change, and the UI shows stale data. So every
update creates new objects for the parts that changed. Immer does this for you in RTK. In
Zustand you write the copies yourself (`{ ...state.items }`).

## Caching

- **Server cache**: keep the result of a request and reuse it until it expires. Query libraries
  (RTK Query) do this. The products list in this task is fetched once and kept in the store.
- **Memory cache of a computed value**: keep the last result of a calculation. See memoization
  below.
- **Browser storage**: keep data across page loads. This task saves the cart in `localStorage`.

## Memoization

Memoization returns a saved result when the inputs have not changed.

- `React.memo(Component)`: skips a render when the props are the same.
- `useMemo(fn, deps)`: keeps a computed value while the dependencies are the same.
- `useCallback(fn, deps)`: keeps a function reference while the dependencies are the same.
- `createSelector(inputs, combiner)`: keeps the result of a derived selector while the input
  selectors return the same values. See [selectors and equality](./selectors-and-equality.md).

Memoization costs memory and a comparison on each call. Add it where a re-render or a calculation
is expensive, or where a reference must stay stable, not everywhere.

## Context vs store

| Question                                     | Context                                | Store                                        |
| -------------------------------------------- | -------------------------------------- | -------------------------------------------- |
| How often does the value change?             | rarely (theme, language, current user) | often (cart, filters, form data)             |
| Who reads it?                                | a few components below one provider    | many components, each reading one part       |
| Can a consumer skip updates it does not use? | no: every consumer re-renders          | yes: selectors and equality checks           |
| Extra setup                                  | a provider component                   | a store (RTK) or a `create()` call (Zustand) |

In short: Context passes a value down the tree. A store lets each component subscribe to only the
data it needs.
