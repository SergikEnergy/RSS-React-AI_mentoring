import { CART_STORAGE_KEY } from '../constants/cart-storage-key'
import { CART_STORAGE_VERSION } from '../constants/cart-storage-version'
import { saveCart } from './save-cart'

describe('saveCart', () => {
  beforeEach(() => {
    localStorage.clear()
    jest.restoreAllMocks()
  })

  it('writes the items with the current version', () => {
    saveCart({ items: { 2: { id: 2, quantity: 1 } } })
    expect(JSON.parse(localStorage.getItem(CART_STORAGE_KEY) ?? '')).toEqual({
      version: CART_STORAGE_VERSION,
      items: { 2: { id: 2, quantity: 1 } },
    })
  })

  it('does not throw when localStorage refuses the write', () => {
    jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('full')
    })
    expect(() => saveCart({ items: {} })).not.toThrow()
  })
})
