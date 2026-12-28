import { Suspense, use, useState } from 'react'
import styles from './index.module.css'

/*
 * Q10. What is special about the `use` API for working with resources?
 * `use(promise)` reads the value of a promise inside render.
 * - While the promise is pending, the component suspends. React shows the nearest <Suspense>
 *   fallback and renders the component again when the promise resolves.
 * - If the promise rejects, the error is thrown to the nearest error boundary.
 * - Unlike other hooks, `use` can be called inside an if or a loop.
 * - `use(Context)` reads a context the same way as useContext, and can also be conditional.
 * The promise must be created once, outside the render, for example with useState(() => ...)
 * or at module level. If each render creates a new promise, the component suspends forever.
 * In React 19, `use` with promises works with Suspense, but caching and fetching are usually
 * left to a library or a framework.
 */

const fetchGreeting = (name: string): Promise<string> =>
  new Promise((resolve) => {
    setTimeout(() => resolve(`Hello, ${name}!`), 1500)
  })

const Greeting = ({ greeting }: { greeting: Promise<string> }) => {
  console.log('[use-api] Greeting render, reading the promise')
  const text = use(greeting)
  return <p>{text}</p>
}

export const UseApiLesson = () => {
  // Created once on mount. Click "load another" to replace it.
  const [greeting, setGreeting] = useState(() => fetchGreeting('student'))
  const [count, setCount] = useState(0)

  return (
    <section className={styles.lesson}>
      <h2>use</h2>
      <Suspense fallback={<p>loading...</p>}>
        <Greeting greeting={greeting} />
      </Suspense>
      <button
        type="button"
        onClick={() => {
          setCount((n) => n + 1)
          console.log('[use-api] new promise created')
          setGreeting(fetchGreeting(`student ${count + 2}`))
        }}
      >
        load another
      </button>
    </section>
  )
}
