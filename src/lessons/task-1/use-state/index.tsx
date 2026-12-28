import { useState } from 'react'
import styles from './index.module.css'

/*
 * Q1. What are the advantages of React Hooks over class components?
 * - Less code: no `this`, no constructor and no `bind` for event handlers.
 * - Related logic stays together: one useEffect can hold a subscription and its cleanup,
 *   instead of splitting them across componentDidMount and componentWillUnmount.
 * - Logic is reused through custom hooks, instead of render props or higher-order components.
 * - Plain functions are easier to read, test and type with TypeScript.
 *
 * Q2. What is the purpose and basic syntax of the `useState` hook?
 * useState keeps a value between renders. It returns [value, setValue]. Calling setValue
 * schedules a new render with the new value. The value is never changed in place.
 *   const [count, setCount] = useState(0)
 * The argument is the initial value. It is used only on the first render.
 */

export const UseStateLesson = () => {
  const [count, setCount] = useState(0)

  // Runs on every render. In StrictMode (development) React renders twice, so you may see
  // this line twice for one click. Production renders once.
  console.log(`[use-state] render, count = ${count}`)

  return (
    <section className={styles.lesson}>
      <h2>useState</h2>
      <p>count: {count}</p>
      <button type="button" onClick={() => setCount(count + 1)}>
        +1 (plain value)
      </button>
      <button type="button" onClick={() => setCount((prev) => prev + 1)}>
        +1 (updater function)
      </button>
      <button type="button" onClick={() => setCount(0)}>
        reset
      </button>
    </section>
  )
}
