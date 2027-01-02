import { THEME_STORAGE_KEY } from '../constants/theme-storage-key'
import type { Theme } from '../types/theme'

/*
 * 11. The theme on start: a saved choice wins. Without one, the operating system setting
 * (the prefers-color-scheme media query) decides. Once the user toggles the theme, the choice is
 * saved and overrides the system setting.
 */
export const getInitialTheme = (): Theme => {
  const saved = localStorage.getItem(THEME_STORAGE_KEY)
  if (saved === 'light' || saved === 'dark') {
    return saved
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}
