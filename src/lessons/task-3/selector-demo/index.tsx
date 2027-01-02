import { selectorDemoSlice } from '../../../features/selector-demo/selector-demo-slice'
import { useAppDispatch } from '../../../store/hooks'
import { MemoizedPanel } from './memoized-panel'
import { NoEqualityPanel } from './no-equality-panel'
import { ShallowEqualPanel } from './shallow-equal-panel'
import styles from './index.module.css'

/*
 * Selector lesson. The three panels read the same data in three ways. Each panel counts its own
 * renders to the console with the [selector-demo] prefix. Press "Bump unrelated": the store
 * changes, but no shown value does. Watch the console: which panels log a render?
 *
 * This parent only dispatches actions and does not read the store, so it never re-renders. Only
 * the panels re-render, and each one on its own.
 */
export const SelectorDemo = () => {
  const dispatch = useAppDispatch()

  return (
    <div className={styles.demo}>
      <h3>Selectors and equality</h3>
      <div className={styles.actions}>
        <button type="button" onClick={() => dispatch(selectorDemoSlice.actions.incrementCount())}>
          Increment count
        </button>
        <button
          type="button"
          onClick={() =>
            dispatch(selectorDemoSlice.actions.changeLabel(`label ${Date.now() % 100}`))
          }
        >
          Change label
        </button>
        <button type="button" onClick={() => dispatch(selectorDemoSlice.actions.bumpUnrelated())}>
          Bump unrelated
        </button>
      </div>

      <NoEqualityPanel />
      <ShallowEqualPanel />
      <MemoizedPanel />
    </div>
  )
}
