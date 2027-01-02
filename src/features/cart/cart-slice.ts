import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'
import { loadCart } from '../../lessons/task-3/utils/load-cart'

/*
 * 1.3.1. Redux has three principles: one store holds the whole state; state is read-only and
 * changes only through actions; changes are made by pure reducers. Redux Toolkit is the standard
 * way to use it today, because createSlice and configureStore remove most of the boilerplate.
 *
 * 1.3.2. createSlice makes the reducer and the action creators from one object. Immer runs
 * inside it: the reducer receives a draft, so `state.items[id].quantity += 1` is written like a
 * mutation, but Immer produces a new immutable state object and shares the unchanged parts.
 *
 * 9. Edge cases: quantity 0 or less removes the line (decreaseItem), adding an existing product
 * increases its count, and an unknown id is ignored by the selectors (select-cart-lines.ts).
 * Every reducer is safe to call with any id.
 */
export const cartSlice = createSlice({
  name: 'cart',
  initialState: loadCart(),
  reducers: {
    addItem: (state, action: PayloadAction<number>) => {
      const id = action.payload
      const line = state.items[id]
      if (line) {
        line.quantity += 1
      } else {
        state.items[id] = { id, quantity: 1 }
      }
    },
    decreaseItem: (state, action: PayloadAction<number>) => {
      const id = action.payload
      const line = state.items[id]
      if (!line) {
        return
      }
      if (line.quantity <= 1) {
        delete state.items[id]
      } else {
        line.quantity -= 1
      }
    },
    removeItem: (state, action: PayloadAction<number>) => {
      delete state.items[action.payload]
    },
  },
})
