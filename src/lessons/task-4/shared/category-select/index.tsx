import { CATEGORIES } from '../../constants/categories'
import styles from './index.module.css'

type CategorySelectProps = {
  value: string
  onChange: (category: string) => void
}

export const CategorySelect = ({ value, onChange }: CategorySelectProps) => (
  <label className={styles.label}>
    Category
    <select value={value} onChange={(event) => onChange(event.target.value)}>
      {CATEGORIES.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
  </label>
)
