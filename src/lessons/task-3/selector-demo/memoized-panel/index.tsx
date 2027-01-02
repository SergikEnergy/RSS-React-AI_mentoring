import { selectSummary } from '../../../../features/selector-demo/select-summary'
import { useAppSelector } from '../../../../store/hooks'
import styles from './index.module.css'

/*
 * FIX 2. createSelector returns the SAME object until count or label changes. No equality
 * function is needed, and the default === check works. Use it for derived objects that many
 * components read, so they all share one memoized result.
 */
export const MemoizedPanel = () => {
  console.log('[selector-demo] createSelector panel: render')

  const summary = useAppSelector(selectSummary)

  return (
    <div className={styles.panel}>
      <p>
        createSelector: {summary.label}, count {summary.count}
      </p>
    </div>
  )
}
