import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'

/*
 * A small slice for the Task 3 selector lesson. It has two fields that the demo reads (count,
 * label) and one field that nothing reads (unrelated). bumpUnrelated changes the store without
 * changing what the demo shows, which makes the re-render difference easy to see.
 *
 * `selectors` (1.3 and 4): createSlice returns a `selectors` object. Each function takes the ROOT
 * state (state.selectorDemo is found by the slice name), so components can use
 * selectorDemoSlice.selectors.selectCount directly with useAppSelector. Writing the selector here
 * keeps the state shape in one place.
 */
type SelectorDemoState = {
  count: number
  label: string
  unrelated: number
}

const initialState: SelectorDemoState = {
  count: 0,
  label: 'start',
  unrelated: 0,
}

export const selectorDemoSlice = createSlice({
  name: 'selectorDemo',
  initialState,
  reducers: {
    incrementCount: (state) => {
      state.count += 1
    },
    changeLabel: (state, action: PayloadAction<string>) => {
      state.label = action.payload
    },
    bumpUnrelated: (state) => {
      state.unrelated += 1
    },
  },
  selectors: {
    selectCount: (state) => state.count,
    selectLabel: (state) => state.label,
    selectUnrelated: (state) => state.unrelated,
  },
})
