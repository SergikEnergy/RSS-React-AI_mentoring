import { useState } from 'react'

/*
 * Q7. What are Custom Hooks, and what problem do they solve?
 * A custom hook is a function whose name starts with `use` and that calls other hooks.
 * It shares stateful logic between components. Each component that calls the hook gets its own
 * state: the logic is shared, the state is not.
 * Without custom hooks, the same useState and handler code is copied into every component.
 */

export const useToggle = (initial = false) => {
  const [isOn, setIsOn] = useState(initial)
  const toggle = () => setIsOn((value) => !value)
  return { isOn, toggle }
}
