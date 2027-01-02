import { createContext } from 'react'
import type { Theme } from '../types/theme'

/*
 * 1.1.1. Context passes a value down the component tree without passing props through every level
 * (prop drilling). It is a channel for shared values that change rarely, such as the theme. It
 * does not store state by itself; the provider does that.
 *
 * 1.1.2. createContext(default) makes the context object. <ThemeContext value={...}> gives the
 * value to everything below it. useContext(ThemeContext) reads the value of the nearest provider.
 * Without a provider above, it returns the default passed to createContext. The default here is
 * null, so useTheme can detect the missing provider and throw a clear error.
 *
 * 1.1.5. use(ThemeContext) does the same job as useContext, but it can also be called inside an
 * if or a loop. useContext must be called at the top level of a component or hook.
 */
type ThemeContextValue = {
  theme: Theme
  toggleTheme: () => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)
