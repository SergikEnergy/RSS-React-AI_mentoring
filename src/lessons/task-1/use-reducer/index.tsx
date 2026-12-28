import { useReducer } from 'react'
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
  console.log('[use-reducer] render, quantity =', state.quantity)

  return (
    <section className={styles.lesson}>
      <h2>useReducer</h2>
      <p>items in cart: {state.quantity}</p>
      <div>
        <button type="button" onClick={() => dispatch({ type: 'add' })}>
          add
        </button>
        <button type="button" onClick={() => dispatch({ type: 'remove' })}>
          remove
        </button>
        <button type="button" onClick={() => dispatch({ type: 'reset' })}>
          reset
        </button>
      </div>
    </section>
  )
}
