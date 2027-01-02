# Task 3 State Management + Context - Mini-shop

---

### Step 1. Theoretical Knowledge Evaluation

Where application state lives and how components subscribe to it affects performance, predictability, and UI scalability. Brief, technically accurate answers supported by the official React, Redux Toolkit / Zustand, and Playwright documentation demonstrate the student's engineering maturity and readiness to justify architectural decisions within a team.

#### 1.1. Context API

1. What problem does the Context API solve, and how does it help avoid prop drilling?
2. Describe the basic mechanism: `createContext`, a provider (`<Context>` / `<Context.Provider>`), and reading values with `useContext`. What does `useContext` return if there is no provider higher in the tree?
3. How does context propagation work? Why are all consumers below a provider re-rendered when `value` changes, even if they are wrapped in `React.memo` or use only part of the value?
4. Why does passing a new object as `value` on every provider render cause unnecessary re-renders, and how can this be fixed (`useMemo`, `useCallback`, or splitting contexts for state and dispatch)?
5. How does the new `use` API differ from `useContext` when reading context (for example, can it be called inside conditions)?

#### 1.2. State Management Principles

1. How do local component state, global client state, and server state differ? Why is server data usually moved into a separate query library?
2. What are unidirectional data flow and immutability? Why does direct state mutation break React's change-detection mechanism?
3. What is the fundamental difference between Context and a specialized store in terms of **selective subscription**? For which data is Context suitable, and for which data is a store suitable?
4. What is derived state, and why is it better to calculate it with selectors rather than store it separately (for example, the cart total)?

#### 1.3. Redux Toolkit

1. Name the three principles of Redux and explain why Redux Toolkit is considered the standard way to use Redux today.
2. What do `configureStore` and `createSlice` do? How does Immer allow “mutating” code in reducers without actually mutating state?
3. How do `useSelector` and `useDispatch` work? How are `RootState` and `AppDispatch` typed, and why are typed hooks (`useAppSelector`, `useAppDispatch`) created?
4. What are memoized selectors (`createSelector`), and when are they needed?
5. What capabilities do Redux DevTools provide for debugging (time travel, action history)?

#### 1.4. Zustand

1. How is a Zustand store created with `create`, and why does it not need a provider?
2. How do Zustand selectors work, and why does subscribing to the entire store (`useStore()` without a selector) cause unnecessary re-renders? What is `useShallow` used for?
3. How do `set` and `get` work? How does shallow merge work in `set`, and what does it mean for updating nested objects (for example, the cart's product array)? What is the second `replace` argument used for?
4. What are the `persist` and `devtools` middleware used for?
5. What should be considered when testing a Zustand store (resetting state between tests)?

6. **State management library choice:**

   Explain the choice between Redux Toolkit and Zustand. What trade-offs (boilerplate, DevTools, bundle size, learning curve) did you consider? How does this decision relate to the query-library choice in Task 4, and how is it recorded in `CHANGELOG.md`?

7. **Store and slice structure:**

   Explain the store structure: how are `products` and `cart` separated, and how are cart items stored (an array or a normalized object keyed by `id`)? Why was this form chosen, and how does it affect update complexity?

8. **Partial updates and selective subscription:**

   Show the selectors through which components read data from the store. How do you ensure that adding an item does not re-render unrelated UI? Where are `createSelector` / `useShallow` used, and why?

9. **Immutability and actions:**

   Review the actions for adding, removing, and changing quantity. How is immutability ensured (Immer in RTK or explicitly creating new objects in Zustand)? How are edge cases handled (quantity ≤ 0, adding an existing item)?

10. **Derived cart state:**

How are item count and total sum calculated? Are they stored in the store or calculated with selectors? How is precision handled when calculating fractional prices?

11. **Theme through Context API:**

Explain the `ThemeProvider` implementation. How is the context value memoized, where is the selected theme stored (is `prefers-color-scheme` and the user's preference considered), and how is the theme attribute applied to the document in `useEffect`? What happens if a component calls the theme hook outside the provider?

12. **Justifying "Context vs store":**

Explain in your own words why the theme is stored in Context while the cart is stored in a store. What would change in performance if the cart were stored in Context? How is this justification documented in `README.md` or `CHANGELOG.md`?

13. **Cart persistence:**

How is the cart saved in `localStorage` (`persist` middleware, `store.subscribe`, or a custom layer)? How are parsing errors, data versioning, and store hydration handled when the application starts?

---
