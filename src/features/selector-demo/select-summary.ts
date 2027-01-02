import { createSelector } from '@reduxjs/toolkit'
import { selectorDemoSlice } from './selector-demo-slice'

/*
 * createSelector (memoized selector). It builds a NEW object {count, label}, but only when count or
 * label change. The same object is returned for every other store update, so the default
 * reference check of useAppSelector is enough. No shallowEqual is needed.
 *
 * Use createSelector when the result is built from several inputs or is expensive, and when the
 * same result is read in many places. A plain selector (selectorDemoSlice.selectors.selectCount)
 * is enough when the selector just returns one existing field.
 */
export const selectSummary = createSelector(
  [selectorDemoSlice.selectors.selectCount, selectorDemoSlice.selectors.selectLabel],
  (count, label) => ({ count, label }),
)
