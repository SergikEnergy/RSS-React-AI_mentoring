import { useContext } from 'react'
import { ThemeContext } from './theme-context'

// Reads the theme from the nearest ThemeProvider. Outside a provider the context value is null,
// so the hook throws a clear error instead of returning undefined and failing later.
export const useTheme = () => {
  const value = useContext(ThemeContext)
  if (!value) {
    throw new Error('useTheme must be used inside ThemeProvider')
  }
  return value
}
