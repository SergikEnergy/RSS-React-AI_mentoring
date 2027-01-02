import { CART_STORAGE_KEY } from '../constants/cart-storage-key'
import { CART_STORAGE_VERSION } from '../constants/cart-storage-version'
import { loadCart } from './load-cart'

const saveRaw = (value: string) => localStorage.setItem(CART_STORAGE_KEY, value)

describe('loadCart', () => {
  beforeEach(() => {
    localStorage.clear()
    jest.restoreAllMocks()
  })

  it('returns an empty cart when nothing is saved', () => {
    expect(loadCart()).toEqual({ items: {} })
  })

  it('returns the saved lines when the version matches', () => {
    saveRaw(JSON.stringify({ version: CART_STORAGE_VERSION, items: { 1: { id: 1, quantity: 2 } } }))
    expect(loadCart()).toEqual({ items: { 1: { id: 1, quantity: 2 } } })
  })

  it('ignores a cart saved with another version', () => {
    saveRaw(JSON.stringify({ version: 999, items: { 1: { id: 1, quantity: 2 } } }))
    expect(loadCart()).toEqual({ items: {} })
  })

  it('ignores items that are not an object', () => {
    saveRaw(JSON.stringify({ version: CART_STORAGE_VERSION, items: null }))
    expect(loadCart()).toEqual({ items: {} })
  })

  it('drops lines with invalid ids or quantities and keeps the valid ones', () => {
    saveRaw(
      JSON.stringify({
        version: CART_STORAGE_VERSION,
        items: {
          a: { id: 1, quantity: 0 },
          b: { id: 2, quantity: -1 },
          c: { id: 3, quantity: 1.5 },
          d: { id: 'four', quantity: 1 },
          e: { id: 5, quantity: '1' },
          f: null,
          g: { id: 7, quantity: 3 },
        },
      }),
    )
    expect(loadCart()).toEqual({ items: { 7: { id: 7, quantity: 3 } } })
  })

  it('returns an empty cart when the saved text is not valid JSON', () => {
    saveRaw('{not json')
    expect(loadCart()).toEqual({ items: {} })
  })

  it('returns an empty cart when localStorage throws', () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    expect(loadCart()).toEqual({ items: {} })
  })
})
