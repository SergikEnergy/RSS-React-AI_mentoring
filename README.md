# RSS React AI Mentoring

Repo for sharing knowledge and basic principles with students, where I'm explaining the React
ecosystem.

Base project setup: React + TypeScript with Redux Toolkit, bundled by Rsbuild.

## Stack

- React 19 + TypeScript 7
- Redux Toolkit + react-redux
- Rsbuild (Rspack) bundler
- Oxlint + Prettier
- Jest + React Testing Library for unit tests
- Playwright (Chromium) for e2e tests
- Husky + commitlint + lint-staged

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:3000.

## Scripts

| Command                    | Description                             |
| -------------------------- | --------------------------------------- |
| `npm run dev`              | Start the dev server                    |
| `npm run build`            | Type-check and build for production     |
| `npm run preview`          | Preview the production build            |
| `npm run lint`             | Lint with oxlint                        |
| `npm run lint:fix`         | Lint and auto-fix                       |
| `npm run format`           | Format the codebase with prettier       |
| `npm run format:check`     | Verify formatting                       |
| `npm run check:file-names` | Verify kebab-case file and folder names |
| `npm run test`             | Run unit tests (jest)                   |
| `npm run test:watch`       | Run unit tests in watch mode            |
| `npm run e2e`              | Run e2e tests (playwright)              |

## Project structure

```
src/
  app.tsx            root component
  index.tsx          app entry (mounted to #root)
  store/             redux store and typed hooks
  features/counter/  counter feature (slice, component, unit tests)
  test/              jest setup (jest-dom matchers)
tests/e2e/           playwright specs
scripts/             kebab-case guard and jest asset mocks
```

## Conventions

- **Naming**: files and folders in kebab-case, enforced by `unicorn/filename-case` (oxlint) and
  `scripts/check-kebab-case.mjs` in the pre-commit hook
- **Functions**: arrow functions with implicit return where possible, enforced by the oxlint rules
  `arrow-body-style`, `prefer-arrow-callback`, and `func-style`
- **Commits**: Conventional Commits, enforced by commitlint through the husky `commit-msg` hook
- **Changelog**: notable changes are documented in `CHANGELOG.md` with SemVer versions
- **Pre-commit**: lint-staged runs oxlint and prettier on staged files
