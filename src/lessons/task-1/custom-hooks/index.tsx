import { useState } from 'react'
import styles from './index.module.css'

/*
 * Q7. What are Custom Hooks, and what problem do they solve?
 * A custom hook is a function whose name starts with `use` and that calls other hooks.
 * It shares stateful logic between components. Each component that calls the hook gets its own
 * state: the logic is shared, the state is not.
 * Without custom hooks, the same useState and handler code is copied into every component.
 *
 * The hook `useToggle` is defined below. The component uses it twice. Each call has its own
 * state, so the two panels open and close independently.
 */

const useToggle = (initial = false) => {
  const [isOn, setIsOn] = useState(initial)
  const toggle = () => setIsOn((value) => !value)
  return { isOn, toggle }
}

export const CustomHookLesson = () => {
  const first = useToggle()
  const second = useToggle(true)

  return (
    <section className={styles.lesson}>
      <h2>Custom hook</h2>
      <div>
        <button type="button" onClick={first.toggle}>
          panel A: {first.isOn ? 'open' : 'closed'}
        </button>
        <button type="button" onClick={second.toggle}>
          panel B: {second.isOn ? 'open' : 'closed'}
        </button>
      </div>
      {first.isOn && <p>Panel A content</p>}
      {second.isOn && <p>Panel B content</p>}
    </section>
  )
}
