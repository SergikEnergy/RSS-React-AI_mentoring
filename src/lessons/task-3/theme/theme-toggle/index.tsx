import { useTheme } from '../use-theme'
import styles from './index.module.css'

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme()

  return (
    <button type="button" className={styles.toggle} onClick={toggleTheme}>
      {theme === 'light' ? 'Dark theme' : 'Light theme'}
    </button>
  )
}
