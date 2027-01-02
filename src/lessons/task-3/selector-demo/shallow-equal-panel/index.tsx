import { shallowEqual } from 'react-redux'
import { selectorDemoSlice } from '../../../../features/selector-demo/selector-demo-slice'
import { useAppSelector } from '../../../../store/hooks'
import styles from './index.module.css'

/*
 * FIX 1. The same selector as in the first panel, with shallowEqual as the second argument of
 * useAppSelector. shallowEqual compares the object's own fields with ===: count and label. The
 * component re-renders only when one of them changes, so "Bump unrelated" does nothing here.
 *
 * Use it when a selector builds an object or an array from several fields, and the fields are
 * plain values. It does not help when a field is itself a new object, such as an array of
 * objects that is rebuilt each time. For that, use createSelector (see memoized-panel).
 */
export const ShallowEqualPanel = () => {
  console.log('[selector-demo] shallowEqual panel: render')

  const data = useAppSelector(
    (state) => ({
      count: selectorDemoSlice.selectors.selectCount(state),
      label: selectorDemoSlice.selectors.selectLabel(state),
    }),
    shallowEqual,
  )

  return (
    <div className={styles.panel}>
      <p>
        shallowEqual: {data.label}, count {data.count}
      </p>
    </div>
  )
}
