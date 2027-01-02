import { selectorDemoSlice } from '../../../../features/selector-demo/selector-demo-slice'
import { useAppSelector } from '../../../../store/hooks'
import styles from './index.module.css'

/*
 * PROBLEM. The selector returns a NEW object on every call. useAppSelector compares the result
 * with === by default, and a new object is never === to the old one. So this panel re-renders on
 * every store update, including "Bump unrelated", even though the shown values are the same.
 */
export const NoEqualityPanel = () => {
  console.log('[selector-demo] no equality panel: render')

  const data = useAppSelector((state) => ({
    count: selectorDemoSlice.selectors.selectCount(state),
    label: selectorDemoSlice.selectors.selectLabel(state),
  }))

  return (
    <div className={styles.panel}>
      <p>
        No equality fn: {data.label}, count {data.count}
      </p>
    </div>
  )
}
