import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import styles from './index.module.css'

/*
 * Q9. What are the new `useActionState` and `useFormStatus` hooks in React 19 for?
 * useActionState connects a form action to state. It returns [state, formAction, isPending].
 * The action receives the previous state and the FormData, and returns the next state. React
 * handles the pending flag, so you do not need separate isLoading / error state.
 *
 * useFormStatus (from 'react-dom') reads the status of the form that the component is inside:
 * { pending, data, method, action }. It must be called in a child component of the <form>,
 * not in the component that renders the form, because it reads its parent form.
 */

type FormState = {
  message: string
  error: string | null
}

const saveName = async (_previous: FormState, formData: FormData): Promise<FormState> => {
  const name = String(formData.get('name') ?? '').trim()
  console.log(`[use-action-state] action started, name = "${name}"`)

  // Pretend to call a server.
  await new Promise((resolve) => setTimeout(resolve, 1000))

  if (name.length < 2) {
    console.log('[use-action-state] validation error')
    return { message: '', error: 'Name must have at least 2 letters' }
  }
  console.log('[use-action-state] success')
  return { message: `Saved "${name}"`, error: null }
}

// Must be rendered inside the <form>, so it can read the form status.
const SubmitButton = () => {
  const { pending } = useFormStatus()
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'saving...' : 'save'}
    </button>
  )
}

export const UseActionStateLesson = () => {
  const [state, formAction, isPending] = useActionState(saveName, {
    message: '',
    error: null,
  })

  return (
    <section className={styles.lesson}>
      <h2>useActionState and useFormStatus</h2>
      <form action={formAction}>
        <input name="name" placeholder="your name" />
        <SubmitButton />
      </form>
      <p>isPending (from the hook): {String(isPending)}</p>
      {state.error && <p role="alert">{state.error}</p>}
      {state.message && <p>{state.message}</p>}
    </section>
  )
}
