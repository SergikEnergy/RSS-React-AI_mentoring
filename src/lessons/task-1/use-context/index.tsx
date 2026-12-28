import type { ReactNode } from 'react'
import { createContext, useContext, useState } from 'react'
import styles from './index.module.css'

/*
 * Q4. How does the `useContext` hook help avoid prop drilling?
 * Prop drilling means passing a value through components that do not use it, only to reach a
 * component deep in the tree. A context provider stores the value once. Any component below the
 * provider reads it with useContext, and the components in between do not need to know about it.
 *
 * Why use {children} inside the provider instead of rendering the components inside it?
 * A provider re-renders when its state changes (here: when the theme changes). Whatever the
 * provider's own function returns is rendered again.
 * - Children written INSIDE the provider (<ThemeProviderWithInnerList> below) are created by the
 *   provider's render. Each toggle makes React create them again and render them again, even if
 *   they do not use the theme. A heavy list is rendered on every click.
 * - Children PASSED IN as a prop ({children} in <ThemeProvider>) are created by the parent's
 *   render, which does not run when the theme changes. The provider receives the same element
 *   object as before, and React skips re-rendering it. Only the components that call
 *   useContext re-render (ThemeButton here).
 * So the provider only re-renders the part of the tree that needs the new value.
 * Note: StrictMode renders components twice in development, so each log line can appear twice.
 */

type Theme = 'light' | 'dark'

type ThemeContextValue = {
  theme: Theme
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

// The state and the toggle function, shared by both providers below.
const useThemeState = (): ThemeContextValue => {
  const [theme, setTheme] = useState<Theme>('light')
  const toggleTheme = () => setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  return { theme, toggleTheme }
}

// Good: children come in as a prop, so they are not re-rendered when the theme changes.
const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const value = useThemeState()
  console.log('[use-context] ThemeProvider render (good)')

  // React 19: <ThemeContext value> is enough, no `.Provider` needed.
  return <ThemeContext value={value}>{children}</ThemeContext>
}

// Bad: the heavy list is written inside the provider, so it is re-created on every theme change.
const ThemeProviderWithInnerList = () => {
  const value = useThemeState()
  console.log('[use-context] ThemeProvider render (bad)')

  return (
    <ThemeContext value={value}>
      <Toolbar />
      <HeavyList />
    </ThemeContext>
  )
}

const useTheme = () => {
  const context = useContext(ThemeContext)
  if (context === null) {
    throw new Error('useTheme must be used inside ThemeProvider')
  }
  return context
}

// Deep inside the tree. It reads the theme without receiving it as a prop.
const ThemeButton = () => {
  const { theme, toggleTheme } = useTheme()
  console.log(`[use-context] ThemeButton render, theme = ${theme}`)
  return (
    <button type="button" onClick={toggleTheme}>
      current theme: {theme}
    </button>
  )
}

// The component in between does not know about the theme.
const Toolbar = () => (
  <div>
    <ThemeButton />
  </div>
)

// A component that is slow to render, for example a long list.
const HeavyList = () => {
  console.log('[use-context] HeavyList render')
  const items = Array.from({ length: 2000 }, (_, index) => index)
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>item {item}</li>
      ))}
    </ul>
  )
}

export const UseContextLesson = () => (
  <section className={styles.lesson}>
    <h2>useContext</h2>

    <h3>Good: children passed as a prop</h3>
    <p>Click the button, then check the console. HeavyList does not render again.</p>
    <ThemeProvider>
      <Toolbar />
      <HeavyList />
    </ThemeProvider>

    <h3>Bad: heavy list written inside the provider</h3>
    <p>Click the button, then check the console. HeavyList renders on every click.</p>
    <ThemeProviderWithInnerList />
  </section>
)
