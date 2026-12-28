import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { decrement, increment, incrementByAmount } from './counter-slice'

export const Counter = () => {
  const dispatch = useAppDispatch()
  const value = useAppSelector((state) => state.counter.value)

  return (
    <section className="counter">
      <h2>Counter</h2>
      <p className="counter-value">count: {value}</p>
      <div className="counter-actions">
        <button type="button" onClick={() => dispatch(increment())}>
          +
        </button>
        <button type="button" onClick={() => dispatch(decrement())}>
          -
        </button>
        <button type="button" onClick={() => dispatch(incrementByAmount(5))}>
          +5
        </button>
      </div>
    </section>
  )
}
