import { configureStore } from '@reduxjs/toolkit'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { Counter } from './counter'
import { counterReducer } from './counter-slice'

const renderCounter = () => {
  const store = configureStore({ reducer: { counter: counterReducer } })

  return render(
    <Provider store={store}>
      <Counter />
    </Provider>,
  )
}

describe('counter', () => {
  it('renders the initial count', () => {
    renderCounter()
    expect(screen.getByText('count: 0')).toBeInTheDocument()
  })

  it('increments the count', async () => {
    const user = userEvent.setup()
    renderCounter()
    await user.click(screen.getByRole('button', { name: '+' }))
    expect(screen.getByText('count: 1')).toBeInTheDocument()
  })

  it('decrements the count', async () => {
    const user = userEvent.setup()
    renderCounter()
    await user.click(screen.getByRole('button', { name: '-' }))
    expect(screen.getByText('count: -1')).toBeInTheDocument()
  })

  it('increments the count by amount', async () => {
    const user = userEvent.setup()
    renderCounter()
    await user.click(screen.getByRole('button', { name: '+5' }))
    expect(screen.getByText('count: 5')).toBeInTheDocument()
  })
})
