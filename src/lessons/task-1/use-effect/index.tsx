import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import styles from './index.module.css'

/*
 * Q3. What role does `useEffect` play, and how should cleanup be implemented correctly?
 * useEffect runs code after React has put the output on the screen (the commit stage).
 * Use it to synchronise with things outside React: timers, subscriptions, event listeners,
 * network requests.
 * The function you return is the cleanup. React runs it before the effect runs again and when
 * the component unmounts. Undo exactly what the setup started:
 *   - setInterval  -> clearInterval(id)
 *   - addEventListener -> removeEventListener with the same function
 *   - fetch        -> AbortController.abort()
 *
 * Q8. Common mistakes when working with useEffect:
 * - Leaving out dependencies, or disabling the lint rule, so the effect reads stale values.
 * - No cleanup, so timers and listeners pile up.
 * - Using an effect to set state that could be calculated during render.
 * - Fetching data without ignoring old responses, which causes race conditions.
 * - Passing an object, array or function that is recreated on each render as a dependency,
 *   which runs the effect again and again.
 * - Putting logic in an effect that belongs in an event handler (for example, "on click").
 *
 * StrictMode note: in development, React mounts the component, unmounts it (runs cleanup) and
 * mounts it again. The console therefore shows "mount: setup", "unmount: cleanup", then
 * "mount: setup" on the first load. This is expected and helps find missing cleanup. Production
 * builds run the effect once.
 *
 * Tree in this lesson: Parent (level 1) renders Child (level 2) through {children}.
 * Both components have the same three effects, so the console shows the order of
 * mount, update and unmount for each level. React runs the effects of children before the
 * effects of their parent on mount and on update.
 *
 * Additional task for students:
 * 1. Click "show / hide" and read the mount and unmount lines for Parent and Child.
 * 2. Click "update step" and find which update lines run, and in which order.
 * 3. Click "remount" and compare it with hide + show. Is the output the same?
 * 4. Add a third level inside Child (a Grandchild with the same three effects) and predict
 *    the console output before you click.
 */

type LevelProps = {
  step: number
  children: ReactNode
}

const Child = ({ step, children }: LevelProps) => {
  // Empty dependency list: runs once on mount, its cleanup runs on unmount.
  useEffect(() => {
    console.log('[use-effect] child mount')
    return () => console.log('[use-effect] child unmount')
  }, [])

  // Runs on mount and whenever `step` changes. The cleanup of the previous run runs first.
  useEffect(() => {
    console.log(`[use-effect] child update, step = ${step}`)
    return () => console.log(`[use-effect] child update cleanup, step = ${step}`)
  }, [step])

  return (
    <div>
      <p>Child step: {step}</p>
      {children}
    </div>
  )
}

const Parent = ({ step, children }: LevelProps) => {
  useEffect(() => {
    console.log('[use-effect] parent mount')
    return () => console.log('[use-effect] parent unmount')
  }, [])

  useEffect(() => {
    console.log(`[use-effect] parent update, step = ${step}`)
    return () => console.log(`[use-effect] parent update cleanup, step = ${step}`)
  }, [step])

  return (
    <div>
      <p>Parent step: {step}</p>
      {children}
    </div>
  )
}

export const UseEffectLesson = () => {
  const [visible, setVisible] = useState(true)
  // Changing `key` makes React throw the old tree away and create a new one: a remount.
  const [key, setKey] = useState(0)
  const [step, setStep] = useState(0)

  return (
    <section className={styles.lesson}>
      <h2>useEffect</h2>
      <div>
        <button type="button" onClick={() => setVisible((v) => !v)}>
          {visible ? 'hide' : 'show'} parent (mount / unmount)
        </button>
        <button type="button" onClick={() => setKey((k) => k + 1)}>
          remount parent (change key)
        </button>
        <button type="button" onClick={() => setStep((s) => s + 1)}>
          update step (update)
        </button>
      </div>
      {visible && (
        <Parent key={key} step={step}>
          <Child step={step}>
            <p>content inside Child</p>
          </Child>
        </Parent>
      )}
    </section>
  )
}
