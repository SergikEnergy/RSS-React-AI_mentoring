# Functional components, routind and modern hooks

---

## 1.1. React Hooks

1. What are the advantages of React Hooks over class components?
2. What is the purpose and basic syntax of the `useState` hook?
3. What role does `useEffect` play, and how should cleanup be implemented correctly?
4. How does the `useContext` hook help avoid prop drilling?
5. What is `useRef` used for, and how is it different from regular state?
6. In which scenarios is `useReducer` preferable to `useState`?
7. What are Custom Hooks, and what problem do they solve?
8. Name common mistakes when working with `useEffect`.
9. What are the new `useActionState` and `useFormStatus` hooks in React 19 for?
10. What is special about the experimental `use` API for working with resources?

### Task about this section - create one component example on each question

If you want - you can combine some hooks - but the main idea is to show how the hook works amd provide with console logs different examples of lifecycle event and commit stages of react
All theoretical question's answers you have to add as a code comments inside specific component for the hook demo

#### 1.2. Error Boundaries

1. What is an Error Boundary, and why are class components used for them?
2. Which lifecycle methods are used to catch errors and render fallback UI?
3. How does error propagation work in the React component tree?

Just create error boundary wrapper and tell inside comments why FC can't implement error boundary

#### 1.4. Testing React Applications

1. Which tools are used to configure testing together with Vite?
2. What is the core principle of React Testing Library philosophy?
3. What is the difference between unit and integration testing in React?
4. Explain the AAA pattern and F.I.R.S.T. principles in unit testing.
5. What role does mocking (Vitest mocks / MSW) play when testing side effects?

Just create a file with answers on this questions

---

#### Mentor Checklist for Project Review

- [ ] **Deploy and PR:** The app is deployed (live version), the Pull Request is properly formatted, and the working branch is up to date with the target repository branch.
- [ ] **AI Documentation (`CHANGELOG.md`):** Presence of a log of decisions made and a brief description of AI usage without publishing sensitive data.
- [ ] **No UI libraries:** Full rejection of MUI, Ant Design, and similar libraries. Code is written from scratch.
- [ ] **Architectural component purity:** No class components except ErrorBoundary.
- [ ] **No direct DOM manipulation:** No direct DOM manipulation (`document.getElementById`, `querySelector`, etc.).
- [ ] **TypeScript presence:** The project is implemented using TypeScript.
- [ ] **TypeScript strictness:** Usage of `any` types and `@ts-ignore` directives is prohibited.
- [ ] **Quality tooling:** Oxlint, Oxfmt, and Husky are configured for automatic pre-commit checks.
- [ ] **State and network request handling:** Correct handling of `idle | loading | success | error`, protection from race conditions, and effect cleanup in `useEffect`.

---
