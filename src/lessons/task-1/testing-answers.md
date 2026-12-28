# 1.4. Testing React applications

## 1. Which tools are used to configure testing together with Vite?

With Vite, the usual setup is **Vitest** (Vite's own test runner, with a Jest-compatible API),
**React Testing Library** for rendering and queries, **jsdom** or **happy-dom** as the browser
environment, and **MSW** for network mocks. End-to-end tests usually use **Playwright** or
Cypress.

This project is built with Rsbuild, not Vite. It uses Jest with SWC, React Testing Library,
jest-dom and Playwright. See `jest.config.mjs` and `playwright.config.ts`.

## 2. What is the core principle of React Testing Library philosophy?

Test the software the way a user uses it. Find elements by role, label or visible text
(`getByRole`, `getByLabelText`, `getByText`), and act with events (`userEvent`). Do not test
implementation details such as internal state, hook calls or class names. A test that passes
after a refactor, and fails only when the behaviour breaks, is a good test.

## 3. What is the difference between unit and integration testing in React?

- **Unit test**: one component, hook or function in isolation. Its dependencies (store, API,
  timers) are replaced with mocks. Example: the counter reducer returns the right value.
- **Integration test**: several parts working together, such as a component with its real
  store or context, or a form that calls a mocked API. It is closer to what the user sees, and
  it finds problems between the parts.

## 4. Explain the AAA pattern and F.I.R.S.T. principles in unit testing.

**AAA** structures each test in three steps:

- **Arrange**: prepare the component, store and data.
- **Act**: do the thing under test, such as a click.
- **Assert**: check the result.

In `counter.test.tsx`: render the counter (Arrange), click `+5` (Act), expect `count: 5`
(Assert).

**F.I.R.S.T.** describes a good unit test:

- **F**ast: runs in milliseconds, so it can run often.
- **I**ndependent: tests do not depend on each other or on order. Each test creates its own store.
- **R**epeatable: the same result every time, with no real network or clock.
- **S**elf-validating: the test passes or fails on its own, with no manual check.
- **T**imely: written close to the code, ideally with it.

## 5. What role does mocking (Vitest mocks / MSW) play when testing side effects?

Side effects such as network calls, timers and modules make tests slow, random or dependent on
outside services. Mocks replace them with controlled behaviour, so the test is fast and
repeatable.

- **Vitest mocks**: `vi.fn()` records calls and returns fixed values, `vi.mock()` replaces a
  module, and `vi.useFakeTimers()` controls `setTimeout` and `setInterval`.
- **MSW (Mock Service Worker)** intercepts requests at the network level. The component calls
  `fetch` as in production, and MSW returns a prepared response. The component code does not
  change between the tests and the real app.

Mock only the boundaries (network, clock, modules outside the test). Do not mock the component
under test, because then the test checks the mock and not the code.
