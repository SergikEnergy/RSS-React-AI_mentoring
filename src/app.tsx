import { Counter } from './features/counter/counter'
import { TaskTwo } from './lessons/task-2/task-two'
import './app.css'

export const App = () => (
  <main className="app">
    <h1>React + Redux Toolkit</h1>
    <Counter />
    <TaskTwo />
  </main>
)
