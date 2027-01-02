# Selectors and equality

The demo is in `src/lessons/task-3/selector-demo/`. Its state is in
`src/features/selector-demo/`. Open the page, press **Bump unrelated** and watch the console.

## What useAppSelector does

When the store changes, `useSelector` runs your selector again. It then compares the new result
with the previous one. If they are different, the component re-renders. The comparison is `===`
by default. The second argument (`equalityFn`) replaces that comparison.

## Why a new object causes re-renders

```ts
const data = useAppSelector((state) => ({
  count: state.selectorDemo.count,
  label: state.selectorDemo.label,
}))
```

The selector returns a **new object** on each call. `{} === {}` is `false`, so the component
re-renders after **every** store update, even when `count` and `label` did not change. This is the
"no equality fn" panel.

## shallowEqual

`shallowEqual` compares the fields of two objects (or the items of two arrays) with `===`, one
level deep:

```ts
const data = useAppSelector(
  (state) => ({
    count: state.selectorDemo.count,
    label: state.selectorDemo.label,
  }),
  shallowEqual,
)
```

If `count` and `label` are the same, `shallowEqual` reports "equal", and the component does not
re-render. Use it when:

- the selector builds an **object or array** from several **plain** fields (numbers, strings,
  booleans);
- the values inside are **the same references** when nothing changed.

`shallowEqual` does **not** help when a field is itself a new object or array. Two arrays of
objects that are rebuilt each time are not `===` at the item level. Use `createSelector` for
that case.

## createSelector

```ts
export const selectSummary = createSelector([selectCount, selectLabel], (count, label) => ({
  count,
  label,
}))
```

`createSelector` remembers the last inputs and the last result. It returns the **same object** as
long as `count` and `label` are unchanged. The default `===` check then works, and no equality
function is needed.

Use `createSelector` when:

- the result is **derived** from several inputs (a total, a filtered list, a joined list);
- the same derived value is read in **many components** (they share one memoized result);
- the calculation is **expensive**;
- a field inside the result is a **new object or array** (shallowEqual is not enough).

## selectors field of createSlice

```ts
createSlice({
  name: 'selectorDemo',
  // ...
  selectors: {
    selectCount: (state) => state.count,
  },
})
```

The `selectors` object is created with the slice. Each function takes the **root** state: RTK finds
`state.selectorDemo` from the slice name. Components call `selectorDemoSlice.selectors.selectCount`
directly. Keep simple field readers here, and keep the state shape in the slice file. Use a
separate `createSelector` file when the selector combines several fields.

## Plain selector, shallowEqual or createSelector?

| Situation                                        | Use                                          |
| ------------------------------------------------ | -------------------------------------------- |
| One existing field                               | plain selector (no equality fn)              |
| An object of plain fields, read in one component | plain selector + `shallowEqual`              |
| A derived object or total, read in many places   | `createSelector`                             |
| An array of objects, rebuilt from the store      | `createSelector`, or `useShallow` in Zustand |

## Zustand equivalent

In Zustand the same problem is solved with `useShallow` from `zustand/react/shallow`:

```ts
const items = useCartStore(useShallow((state) => Object.values(state.items)))
```

The array is new on each call, but `useShallow` compares its items one by one. See
`src/lessons/task-3/zustand/shop/cart-panel/index.tsx`.
