import { formatPrice } from './format-price'

describe('formatPrice', () => {
  it('formats whole cents as dollars', () => {
    expect(formatPrice(1299)).toBe('$12.99')
  })

  it('formats zero and small amounts', () => {
    expect(formatPrice(0)).toBe('$0.00')
    expect(formatPrice(5)).toBe('$0.05')
  })

  it('adds thousands separators', () => {
    expect(formatPrice(100000)).toBe('$1,000.00')
  })
})
