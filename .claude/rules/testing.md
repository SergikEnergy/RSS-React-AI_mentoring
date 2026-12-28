---
paths:
  - 'src/**/*.test.{ts,tsx}'
  - 'tests/e2e/**'
---

# Testing rules

Tests here are examples only. Keep them small and do not add more unless asked.

## Unit (Jest + React Testing Library)

- Put tests next to the code: `<name>.test.tsx`
- Query by role or visible text and interact with `userEvent`
- Create a new store for each test (see `renderCounter` in `counter.test.tsx`)
- Jest transforms with SWC and does not type-check; `yarn build` does
- CSS and image imports are mocked through `moduleNameMapper`

## E2E (Playwright)

- Specs go in `tests/e2e/` as `*.spec.ts`; Jest ignores that folder
- Chromium only
- Playwright starts `yarn dev` itself, but reuses anything already listening on port 3000,
  so make sure that is this app
