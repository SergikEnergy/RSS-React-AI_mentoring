import type { ErrorInfo, ReactNode } from 'react'
import { Component, useState } from 'react'
import styles from './index.module.css'

/*
 * Q1. What is an Error Boundary, and why are class components used for them?
 * An Error Boundary is a component that catches errors thrown while its children render, and
 * shows a fallback UI instead of a blank page.
 * Only class components can be error boundaries. The lifecycle methods that catch errors
 * (getDerivedStateFromError and componentDidCatch) exist only on classes. No hook offers the
 * same behaviour, so the React team still asks for a class. The library `react-error-boundary`
 * wraps a class so that function components can use it.
 *
 * Q2. Which lifecycle methods are used to catch errors and render fallback UI?
 * - static getDerivedStateFromError(error): runs during render. It returns new state, so the
 *   next render shows the fallback UI. Do not put side effects here.
 * - componentDidCatch(error, info): runs in the commit stage. Use it for side effects such as
 *   logging. `info.componentStack` shows which components were involved.
 *
 * Q3. How does error propagation work in the React component tree?
 * An error works like an exception: React goes up the tree from the component that threw,
 * until it finds the nearest error boundary. That boundary replaces its children with the
 * fallback. Parts of the app outside that boundary keep working.
 * Error boundaries do NOT catch errors in event handlers (use try/catch there), in async code
 * such as setTimeout or promises, in server rendering, or in the boundary itself.
 *
 * Why a function component cannot be an error boundary: a function component has no
 * getDerivedStateFromError or componentDidCatch, and no hook gives a component a way to catch
 * errors thrown by its children. A function can only render; it cannot be told that its child
 * failed.
 */

type ErrorBoundaryProps = {
  children: ReactNode
}

type ErrorBoundaryState = {
  error: Error | null
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.log(`[error-boundary] caught: ${error.message}`, info.componentStack)
  }

  render() {
    if (this.state.error) {
      return <p role="alert">Something went wrong: {this.state.error.message}</p>
    }
    return this.props.children
  }
}

// A child that fails on purpose when `broken` is true.
const Unstable = ({ broken }: { broken: boolean }) => {
  if (broken) {
    throw new Error('Unstable component failed to render')
  }
  return <p>Unstable component works</p>
}

export const ErrorBoundaryLesson = () => {
  const [broken, setBroken] = useState(false)

  return (
    <section className={styles.lesson}>
      <h2>Error boundary</h2>
      <button type="button" onClick={() => setBroken(true)}>
        break the child
      </button>
      <ErrorBoundary>
        <Unstable broken={broken} />
      </ErrorBoundary>
    </section>
  )
}
