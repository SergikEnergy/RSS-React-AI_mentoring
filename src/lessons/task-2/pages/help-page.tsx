import type { ActionFunctionArgs } from 'react-router'
import { Form, useActionData, useNavigation } from 'react-router'
import { SMALL_DELAY, wait } from '../api/mock-server'
import styles from '../task-two.module.css'

export type HelpResult = { ok: true; name: string } | { ok: false; error: string }

/*
 * 1.2.5. An action handles a form submission. <Form method="post"> sends the form data here
 * instead of to a server. The action runs on the client, reads the form, and returns a result.
 * After the action, the router reloads the route's data, so the page updates.
 * The action can also throw a Response, which goes to the error page.
 */
export const helpAction = async ({ request }: ActionFunctionArgs): Promise<HelpResult> => {
  const formData = await request.formData()
  const name = String(formData.get('name') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  if (!name || !message) {
    return { ok: false, error: 'Please fill in your name and message.' }
  }

  // Simulate a server that takes SMALL_DELAY ms to answer.
  await wait(SMALL_DELAY, request.signal)
  return { ok: true, name }
}

/*
 * 1.3.2. Navigate vs useNavigate:
 * - <Navigate to="/" /> is a component. It redirects as soon as it is rendered, for example
 *   "if the user is not logged in, go to /login". Use it for redirects that come from the markup.
 * - useNavigate() returns a function. Call it from an event handler or effect, for example after
 *   a successful save: navigate('/news').
 * - The `replace: true` option replaces the current history entry instead of adding one, so the
 *   Back button skips the page that redirected (for example, a finished login form).
 * This page only shows the result, so it uses neither; it stays on /help.
 *
 * 1.2.5. useActionData returns the value that the action returned (undefined before a submit).
 * useNavigation().state === 'submitting' shows that the form is being sent.
 */
export const HelpPage = () => {
  const result = useActionData<typeof helpAction>()
  const navigation = useNavigation()
  const isSending = navigation.state === 'submitting'

  return (
    <section className={styles.page}>
      <h2>Help</h2>
      <p>Send a message to the support team. The answer comes back after {SMALL_DELAY} ms.</p>

      <Form method="post" className={styles.form}>
        <label>
          Name
          <input name="name" type="text" required />
        </label>
        <label>
          Message
          <textarea name="message" rows={4} required />
        </label>
        <button type="submit" className={styles.button} disabled={isSending}>
          {isSending ? 'Sending…' : 'Send'}
        </button>
      </Form>

      {result && !result.ok && <p className={styles.error}>{result.error}</p>}
      {result && result.ok && (
        <p className={styles.success}>Thanks, {result.name}. Your message was received.</p>
      )}
    </section>
  )
}
