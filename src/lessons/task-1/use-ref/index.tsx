import { useRef, useState } from 'react'
import styles from './index.module.css'

/*
 * Q5. What is `useRef` used for, and how is it different from regular state?
 * useRef returns an object { current } that keeps its value between renders.
 * - Changing ref.current does NOT re-render the component. State changes do.
 * - Use a ref for values that the screen does not show: timer ids, previous values, DOM nodes.
 * - Read and write ref.current in event handlers and effects, not during render.
 * - Use state for values that the screen shows and that must update the UI.
 * Refs are also the React way to reach a DOM element (for example, to focus an input).
 */

export const UseRefLesson = () => {
  const inputRef = useRef<HTMLInputElement>(null)
  const clicksRef = useRef(0)
  const [stateClicks, setStateClicks] = useState(0)

  const onRefClick = () => {
    clicksRef.current += 1
    console.log(`[use-ref] ref clicks = ${clicksRef.current} (no re-render)`)
  }

  const onStateClick = () => {
    setStateClicks((n) => n + 1)
    console.log('[use-ref] state click (re-render)')
  }

  return (
    <section className={styles.lesson}>
      <h2>useRef</h2>
      <input ref={inputRef} placeholder="type here" />
      <div>
        <button type="button" onClick={() => inputRef.current?.focus()}>
          focus input
        </button>
        <button type="button" onClick={onRefClick}>
          ref click (check console)
        </button>
        <button type="button" onClick={onStateClick}>
          state click: {stateClicks}
        </button>
      </div>
    </section>
  )
}
