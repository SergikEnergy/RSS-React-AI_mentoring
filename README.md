# RSS React AI Mentoring

Repo for sharing knowledge and basic principles with students, where I'm explaining the React
ecosystem.

A React mentoring course: hooks, the Context API and state managers. The
course plan is in [CLAUDE.md](CLAUDE.md#course-plan). Current state: environment setup only.
Working rules and skills: [docs/skills-and-rules.md](docs/skills-and-rules.md).

## Stack

- React 19 + TypeScript 7
- Redux Toolkit + react-redux
- Rsbuild (Rspack) bundler
- Oxlint + Oxfmt + Stylelint
- Jest + React Testing Library for unit tests
- Playwright (Chromium) for e2e tests
- Husky + commitlint + lint-staged

## Getting started

Requires Node.js **24.24.0** exactly (see `.nvmrc`); `yarn install` fails on other versions.

```bash
nvm install 24.24.0
nvm use 24.24.0
```

```bash
yarn install
yarn dev
```

The dev server runs at <http://localhost:3000>.

## Scripts

| Command                 | Description                             |
| ----------------------- | --------------------------------------- |
| `yarn dev`              | Start the dev server                    |
| `yarn build`            | Type-check and build for production     |
| `yarn preview`          | Preview the production build            |
| `yarn lint`             | Lint with oxlint                        |
| `yarn lint:fix`         | Lint and auto-fix                       |
| `yarn lint:css`         | Lint CSS with stylelint                 |
| `yarn format`           | Format the codebase with oxfmt          |
| `yarn format:check`     | Verify formatting                       |
| `yarn check:file-names` | Verify kebab-case file and folder names |
| `yarn test`             | Run unit tests (jest)                   |
| `yarn test:watch`       | Run unit tests in watch mode            |
| `yarn e2e`              | Run e2e tests (playwright)              |

## Project structure

```
src/
  app.tsx            root component
  index.html         HTML template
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
- **Imports**: at the top of the file and sorted by oxlint; `yarn lint:fix` reorders them
- **Functions**: arrow functions with implicit return where possible, enforced by the oxlint rules
  `arrow-body-style`, `prefer-arrow-callback`, and `func-style`
- **Commits**: Conventional Commits, enforced by commitlint through the husky `commit-msg` hook
- **Changelog**: notable changes are documented in `CHANGELOG.md` with SemVer versions
- **Pre-commit**: lint-staged runs oxlint, stylelint, and oxfmt on staged files
