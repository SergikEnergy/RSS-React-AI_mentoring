import type { ReactNode } from 'react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { THEME_STORAGE_KEY } from '../../constants/theme-storage-key'
import { getInitialTheme } from '../../utils/get-initial-theme'
import { ThemeContext } from '../theme-context'

type ThemeProviderProps = {
  children: ReactNode
}

/*
 * 1.1.3. When the value changes, React re-renders every consumer below the provider. A consumer
 * that uses only one field is re-rendered too, and React.memo on a child does not stop it,
 * because the context update goes past memo.
 *
 * 1.1.4. A new object as `value` on every render is a new value for React, even when the data is
 * the same. useMemo keeps the same object while theme and toggleTheme are the same. For larger
 * apps, state and dispatch are often split into two contexts, so the functions never change.
 *
 * 11. The theme is kept in React state. The initial value is a lazy initializer, so
 * getInitialTheme runs once. The theme is written to document.documentElement in an effect,
 * because the DOM is outside React, and the CSS reads it. The user's choice is saved only when
 * the user toggles, so an OS change still applies to a user who has not chosen.
 */
export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  // Side effects (saving) happen in the event handler, not inside the state updater, because React
  // may run an updater twice in StrictMode.
  const toggleTheme = useCallback(() => {
    const next = theme === 'light' ? 'dark' : 'light'
    localStorage.setItem(THEME_STORAGE_KEY, next)
    setTheme(next)
  }, [theme])

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])

  return <ThemeContext value={value}>{children}</ThemeContext>
}
