import { useEffect, useReducer, useState } from 'react'
import styles from './index.module.css'

/*
 * Q6. In which scenarios is `useReducer` preferable to `useState`?
 * - The next state depends on several values or on the previous state in a complex way.
 * - Many different events change the same state. Each one is an action with a name, so the
 *   list of possible changes is visible in one place.
 * - The logic should be testable on its own, because a reducer is a plain function.
 * - Several components need to change the same state. You can pass `dispatch` down, and it
 *   never changes between renders.
 * For one independent value, such as a checkbox or a text field, useState is simpler.
 *
 * Identity of `dispatch`: React gives the same dispatch function on every render. The setter
 * from useState does the same, so this is NOT a difference between the two hooks. Both are
 * stable without you doing anything. A function you write inside the component, such as
 * `const addItem = () => ...`, is a new function on every render. The lesson logs these three
 * cases, so you can see which identity changes and which does not.
 */

type CartState = { quantity: number }

type CartAction = { type: 'add' } | { type: 'remove' } | { type: 'reset' }

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'add':
      return { quantity: state.quantity + 1 }
    case 'remove':
      return { quantity: Math.max(0, state.quantity - 1) }
    case 'reset':
      return { quantity: 0 }
  }
}

export const UseReducerLesson = () => {
  const [state, dispatch] = useReducer(cartReducer, { quantity: 0 })
  const [clicks, setClicks] = useState(0)
  console.log('[use-reducer] render, quantity =', state.quantity)

  // A plain function written in the component: a new function on every render.
  const addItem = () => dispatch({ type: 'add' })

  // An effect runs only when a dependency changes identity. With a stable value, it logs once
  // on mount and never again. With a new function on every render, it logs on every render.
  // StrictMode runs effects twice on mount, so the mount line can appear twice.
  useEffect(() => {
    console.log('[use-reducer] dispatch identity changed')
  }, [dispatch])

  useEffect(() => {
    console.log('[use-reducer] setClicks (useState setter) identity changed')
  }, [setClicks])

  useEffect(() => {
    console.log('[use-reducer] addItem (inline function) identity changed')
  }, [addItem])

  return (
    <section className={styles.lesson}>
      <h2>useReducer</h2>
      <p>items in cart: {state.quantity}</p>
      <div>
        <button type="button" onClick={addItem}>
          add
        </button>
        <button type="button" onClick={() => dispatch({ type: 'remove' })}>
          remove
        </button>
        <button type="button" onClick={() => dispatch({ type: 'reset' })}>
          reset
        </button>
      </div>
      <p>
        Identity check: click the buttons and watch the console. The effects for dispatch and
        setClicks log only on mount. The effect for addItem logs on every render.
      </p>
      <button type="button" onClick={() => setClicks((n) => n + 1)}>
        useState setter clicks: {clicks}
      </button>
    </section>
  )
}
