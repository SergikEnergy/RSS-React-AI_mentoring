import { THEME_STORAGE_KEY } from '../constants/theme-storage-key'
import { getInitialTheme } from './get-initial-theme'

const mockSystemDark = (matches: boolean) => {
  window.matchMedia = jest.fn().mockReturnValue({ matches })
}

describe('getInitialTheme', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('uses a saved light choice over the system setting', () => {
    mockSystemDark(true)
    localStorage.setItem(THEME_STORAGE_KEY, 'light')
    expect(getInitialTheme()).toBe('light')
  })

  it('uses a saved dark choice over the system setting', () => {
    mockSystemDark(false)
    localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    expect(getInitialTheme()).toBe('dark')
  })

  it('follows a dark system setting when nothing is saved', () => {
    mockSystemDark(true)
    expect(getInitialTheme()).toBe('dark')
  })

  it('falls back to light when nothing is saved and the system is light', () => {
    mockSystemDark(false)
    expect(getInitialTheme()).toBe('light')
  })

  it('ignores a saved value that is not a known theme', () => {
    mockSystemDark(false)
    localStorage.setItem(THEME_STORAGE_KEY, 'blue')
    expect(getInitialTheme()).toBe('light')
  })
})
