# CLAUDE.md

Guidance for AI agents working in this repository.

## Project

A mentoring project for a React course. Students learn React hooks, the Context API and state
managers by opening one small example at a time. Keep code simple and readable, because students
read it.

The `init` branch only sets up the environment. Lessons are built on later branches. The Redux
counter in `src/features/counter` is a placeholder that proves the toolchain works.

## Course plan

### Part 1: hooks and Context API

| #   | Topic            | What the example shows                                             |
| --- | ---------------- | ------------------------------------------------------------------ |
| 01  | `useState`       | A single component with a single piece of state, such as a counter |
| 02  | `useEffect`      | Mount, update, unmount and remount, each logged to the console     |
| 03  | `useReducer`     | State changes described by actions                                 |
| 04  | Context API      | `createContext`, a provider and `useContext`                       |
| 05  | `useActionState` | React 19 form actions: pending, result and error states            |
| 06  | `use`            | React 19: reading a promise with Suspense, and reading context     |

Possible additions, to confirm before building: `useRef`, `useMemo`, `useCallback`, custom
hooks, `useOptimistic`, `useFormStatus`, `useTransition`.

### Part 2: state managers (advanced)

1. Redux Toolkit (already installed)
2. RTK Query for server data (ships with `@reduxjs/toolkit`)
3. Zustand as an alternative to Redux Toolkit (approved, install when its lesson starts)

### Lesson rules

See [.claude/rules/lessons.md](.claude/rules/lessons.md). All rules and skills are listed in
[docs/skills-and-rules.md](docs/skills-and-rules.md).

## Requirements

| Area            | Required tool                    | Config                             |
| --------------- | -------------------------------- | ---------------------------------- |
| UI and language | React 19 + TypeScript            | `tsconfig.*.json`                  |
| Bundler         | Rsbuild (not Vite or webpack)    | `rsbuild.config.ts`                |
| JS/TS linting   | oxlint (not ESLint)              | `.oxlintrc.json`                   |
| CSS linting     | Stylelint                        | `.stylelintrc.json`                |
| Formatting      | Oxfmt (not Prettier)             | `.oxfmtrc.json`                    |
| Unit tests      | Jest + React Testing Library     | `jest.config.mjs`                  |
| E2E tests       | Playwright                       | `playwright.config.ts`             |
| Change history  | `CHANGELOG.md`                   | Keep a Changelog + SemVer          |
| State           | Redux Toolkit + react-redux      | `src/store`                        |
| Git hooks       | Husky + lint-staged + commitlint | `.husky/`, `commitlint.config.mjs` |
| Package manager | Yarn 4 (not npm or pnpm)         | `packageManager`, `.yarnrc.yml`    |

Do not swap or add a tool in these areas without asking.

Node.js is fixed at **24.24.0**. Yarn does not enforce `engines`, so the `preinstall` script in
`package.json` (`scripts/check-node-version.mjs`) fails `yarn install` on any other version. To
change it, update `.nvmrc`, `engines.node` in `package.json` and this file together, and keep
`@types/node` on the same major version.

Yarn 4 runs from the release committed in `.yarn/releases/`, so do not install a global Yarn. Use
`yarn add` and `yarn remove` to change dependencies, never edit `yarn.lock` by hand.

## Commands

```bash
yarn install
yarn dev              # http://localhost:3000
yarn build            # type-check (tsc -b) + production build into dist/
yarn preview          # serve the production build

yarn lint             # oxlint
yarn lint:fix
yarn lint:css         # stylelint
yarn format           # oxfmt --write
yarn format:check
yarn check:file-names # kebab-case guard

yarn test             # jest
yarn test:watch
yarn e2e              # playwright
```

A single test: `yarn test -- counter` or `yarn e2e -- -g "by amount"`.

On a fresh machine, run `yarn playwright install chromium` before the first e2e run.

## Before finishing a change

These must pass:

```bash
yarn lint && yarn lint:css && yarn format:check && yarn check:file-names
yarn build
```

The pre-commit hook only lints and formats staged files and checks file names. It does not run
the type-check, so run `yarn build` yourself.

## Structure

```
src/
  index.tsx          entry: mounts <App /> inside StrictMode and the Redux Provider
  index.html         HTML template (title and favicon come from rsbuild.config.ts)
  app.tsx            root component
  index.css          global styles and light/dark theme variables
  app.css            app and feature styles
  store/             configureStore, RootState, AppDispatch, typed hooks
  features/<name>/   one folder per feature: slice, component, unit test
  test/setup.ts      jest-dom matchers
tests/e2e/           Playwright specs (*.spec.ts)
scripts/             kebab-case guard and Jest asset mocks
public/              static files copied as-is
```

## Code conventions

### Naming

- Files and folders: kebab-case (`counter-slice.ts`, not `CounterSlice.ts`)
- CSS classes: kebab-case (`counter-actions`), enforced by Stylelint
- Components: PascalCase identifiers, named exports

### Imports

- All imports go at the top of the file (`import/first`)
- Order: side-effect imports, Node built-ins, packages, local modules, styles
  (`simple-import-sort/imports` in `.oxlintrc.json`)
- Do not sort by hand: `yarn lint:fix` does it, and so does the pre-commit hook

### TypeScript and React

- Strict mode is on (the TypeScript 7 default); do not turn it off
- Use `import type` for type-only imports (`verbatimModuleSyntax`)
- No `enum`, namespaces, or constructor parameter properties (`erasableSyntaxOnly`)
- Function expressions only: `const x = () => ...`, never `function x() {}`
- Use an implicit return when the body is a single expression
- Function components and hooks only

### State

- Each feature owns its slice in `src/features/<name>/<name>-slice.ts`
- Register reducers in `src/store/index.ts`
- Use `useAppSelector` and `useAppDispatch` from `src/store/hooks.ts`, not the untyped
  react-redux hooks

### Style

- Oxfmt (Prettier-compatible): no semicolons, single quotes, 100 characters per line
- LF line endings (`.gitattributes`)
- Colors come from the CSS variables in `src/index.css`, so both themes keep working

## Testing

The tests are examples that show students Jest and Playwright. Testing is not the focus of this
project: do not add tests for new lessons unless asked, and keep the existing ones passing.

Unit tests sit next to the code (`<name>.test.tsx`); Playwright specs go in `tests/e2e/`. Details:
[.claude/rules/testing.md](.claude/rules/testing.md).

## Changelog and versioning

`CHANGELOG.md` is the record of the project's changes. For every notable change:

1. Read the latest entry first
2. Add a new `## [x.y.z] - YYYY-MM-DD` entry at the top (`Added`, `Changed`, `Fixed`, `Removed`)
3. Set the same version in `package.json` and run `yarn install --mode update-lockfile`

While below 1.0.0, features and tooling bump the minor version and fixes bump the patch version.

## Git

- Current working branch: `init`. `main` is the target for pull requests
- Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `test:`, `build:`)
- Do not bypass hooks with `--no-verify`
