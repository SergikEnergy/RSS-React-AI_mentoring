import { Counter } from './features/counter/counter'
import { TaskOne } from './lessons/task-1/task-one'
import './app.css'

export const App = () => (
  <main className="app">
    <h1>React + Redux Toolkit</h1>
    <Counter />
    <TaskOne />
  </main>
)
