# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.20.0] - 2027-01-02

### Added

- Task 4 data queries in `src/lessons/task-4/`: the same product list loaded with RTK Query
  (`rtk-query/`, in the Redux store) and with TanStack Query plus Zustand (`tanstack/` and
  `zustand/`). Both demos show how to avoid unnecessary requests: a fresh cache is not refetched on
  mount, "Refresh if older than 30 s" skips the network while data is fresh, "Sell one" updates the
  cached stock without a refetch, and structural sharing keeps the same reference when a refetch
  returns the same data. "Invalidate lists" and "Refresh (always)" show the explicit refetch paths.
  Every real network request logs a `[task-4]` line to the console
- Fake API for Task 4 in `src/lessons/task-4/api/` (in-memory products with a category and stock,
  `REQUEST_DELAY` of 800 ms)
- `@tanstack/react-query` 5 added as a dependency for the TanStack Query demo, as requested in
  `docs/TASK4.md`

### Changed

- `src/store/index.ts` registers the RTK Query API (`productsApi`) with its reducer and middleware,
  and calls `setupListeners` for refetch on focus and reconnect
- `src/app.tsx` renders `<TaskFour />`. Task 1, Task 2 and Task 3 are kept and can be shown again
  by uncommenting them

## [0.19.0] - 2027-01-02

### Added

- Zustand version of the Task 3 mini-shop in `src/lessons/task-3/zustand/` (`zustand` 5 added as a
  dependency). Same UI and behaviour as the Redux version: stores in `zustand/store/` (products
  with an async action, cart with `persist` and `partialize`), components in `zustand/shop/` using
  `useShallow` for the cart items and `useMemo` for derived totals. The theme stays in Context.
  Show it by uncommenting the import and `<TaskThreeZustand />` in `task-three.tsx`
- Redux selector lesson in `src/lessons/task-3/selector-demo/`: three panels read the same data
  (a selector without an equality function, with `shallowEqual`, and with a `createSelector`
  memoized object). Each panel logs its renders to the console. The demo slice is in
  `src/features/selector-demo/`
- Theory sheets in `docs/task-3/`: `state-management-basics.md` (kinds of state, Flux flow, Redux
  principles, immutability, caching, memoization, Context vs store),
  `redux-toolkit-vs-zustand.md` (pros, cons, comparison table, recommendation) and
  `selectors-and-equality.md` (`shallowEqual`, `createSelector`, the `selectors` field of
  `createSlice`, `useShallow`)

### Removed

- The counter placeholder: `src/features/counter/`, its Jest test, its Playwright spec
  (`tests/e2e/counter.spec.ts`), its store entry and its commented-out import in `app.tsx`

## [0.18.0] - 2027-01-02

### Added

- Task 3 mini-shop in `src/lessons/task-3/`: a product list loaded from a fake API (mock JSON in
  `public/mocks/products.json`, `SMALL_DELAY` of 1000 ms), a cart with add, decrease, remove and
  total, and a theme toggle. Theory answers are in code comments
- Products slice (`src/features/products/`) with a `createAsyncThunk` and the pending, fulfilled and
  rejected states; cart slice (`src/features/cart/`) with the cart stored as an object keyed by
  product id; memoized selectors for lines, count and total. Prices are integer cents
- Cart persistence in `localStorage` with a version number, validation of every saved line, and an
  empty cart on any error (`utils/load-cart.ts`, `utils/save-cart.ts`)
- `ThemeProvider`, `useTheme` and `ThemeToggle` (Context API). The theme starts from the saved
  choice, or from `prefers-color-scheme` when nothing is saved, and is set as `data-theme` on
  `<html>`
- Unit tests for the utilities `format-price`, `load-cart`, `save-cart` and `get-initial-theme`
- Rule `.claude/rules/code-style.md` for the project structure

### Changed

- `src/app.tsx` renders `<TaskThree />`. The Task 1 and Task 2 components are kept and can be
  shown again by uncommenting them
- `src/store/index.ts` registers the `products` and `cart` slices and saves the cart after each
  change
- `src/index.css` applies the dark colours also with `data-theme='dark'`, so a chosen theme
  overrides the system setting

### Decisions

- State library: Redux Toolkit, which is already installed, so no dependency was added. Zustand
  stays approved for its own lesson
- Theme in Context, cart in the store: the theme is one small value read by few components. The
  cart changes often and is read in parts, so selectors avoid re-rendering unrelated components

## [0.17.0] - 2026-12-28

### Added

- Task 2 routing app in `src/lessons/task-2/` built with React Router 8 in data mode
  (`createBrowserRouter` + `RouterProvider`, no framework features). Pages: news list with a
  `?q=` search (loader and URL as state), news detail at `/news/:id` (path parameter, preserved
  query string), About, Help with a form action (`useActionData`, `useNavigation`), a 404 page
  (splat route) and error elements (`useRouteError`). The navbar is in the root layout with
  `NavLink`. Theory answers are in code comments
- Styles for the Task 2 app in `src/lessons/task-2/task-two.module.css`: a card layout for the
  news list, a pill navbar with the current page highlighted, styled search, form, button and
  message states, a 404 layout, and keyboard focus rings. Colours come from the theme variables
- Mock news in `public/mocks/news.json` (ten items), read through a simulated server with a
  `SMALL_DELAY` of 1500 ms (`src/lessons/task-2/api/mock-server.ts`)
- `react-router` 8.5.5 dependency

### Changed

- `src/app.tsx` renders `<TaskTwo />` instead of `<TaskOne />`. The Task 1 lessons stay in the
  code and can be shown again by uncommenting them in `task-one.tsx`

## [0.16.0] - 2026-12-28

### Added

- Task 1 lessons in `src/lessons/task-1/`, one folder per lesson with `index.tsx` and
  `index.module.css`: `use-state`, `use-effect` (a Parent and Child tree with mount, update and
  unmount logs on both levels, and StrictMode notes), `use-context` (children passed as a prop
  versus rendered inside the provider), `use-ref`, `use-reducer`, `custom-hooks` (`useToggle`),
  `use-action-state` with `useFormStatus`, `use-api` (`use` with Suspense), and `error-boundary`
  (an `ErrorBoundary` class). Answers to the theory questions are in code comments
- `src/lessons/task-1/testing-answers.md` with answers to the testing questions
- Bright colour variables (`--pink`, `--orange`, `--yellow`, `--green`, `--cyan`, `--violet`) for
  light and dark themes in `src/index.css`, and a CSS module in each lesson folder that styles its
  cards, buttons, inputs and lists
- `TaskOne` component (`src/lessons/task-1/task-one.tsx`) imports every Task 1 lesson and renders
  each one commented out, so a lesson can be shown by uncommenting its import and JSX line

### Changed

- `src/app.tsx` renders `<TaskOne />` instead of a single demo component. The Redux counter
  placeholder stays on the page
- `add-lesson` skill: one folder per lesson (`index.tsx` and `index.module.css`), and one
  `task-<n>.tsx` component per task that holds the commented-out lessons

## [0.15.0] - 2026-12-28

### Changed

- Formatter switched from Prettier to Oxfmt 0.84.0 (`oxfmt` devDependency). It keeps the same
  style: no semicolons, single quotes, 100-character print width
- `format`, `format:check` scripts and the lint-staged formatting steps run `oxfmt`
- Ignore patterns for the formatter moved into `.oxfmtrc.json` (`ignorePatterns`)

### Removed

- `prettier` devDependency, `.prettierrc.json` and `.prettierignore`

## [0.14.0] - 2026-12-28

### Added

- `@swc/core` and `@testing-library/dom` as explicit devDependencies. npm used to install these
  peer dependencies automatically; Yarn does not, and Jest needs both

### Changed

- Package manager switched from npm to Yarn 4.19.0: `packageManager` field in `package.json`,
  release file in `.yarn/releases/`, `.yarnrc.yml` with `nodeLinker: node-modules`, and
  `yarn.lock` instead of `package-lock.json`
- Git hooks, the Playwright web server, scripts, docs and skills use `yarn` instead of `npm run`
  and `npx`
- Node.js version check moved from `.npmrc` (`engine-strict`) to a `preinstall` script
  (`scripts/check-node-version.mjs`), because Yarn does not enforce `engines`

### Removed

- `.npmrc`, replaced by `.yarnrc.yml`

## [0.13.0] - 2026-12-28

### Added

- Automatic import sorting through oxlint with `eslint-plugin-simple-import-sort`, and
  `import/first` to keep imports at the top of each file. npm also installs `eslint` as the
  plugin's peer dependency; oxlint remains the only linter

### Changed

- Imports reordered in `src/index.tsx` and `counter-slice.ts`
- Tests are documented as examples: lessons no longer require them, and e2e is no longer part of
  the required checks

## [0.12.0] - 2026-12-28

### Added

- `.nvmrc` pinning Node.js 24.24.0 (Node 24 LTS, security release of 2026-12-07)
- `.npmrc` with `engine-strict=true`, so installs fail on any other Node.js version
- `docs/skills-and-rules.md`, rules in `.claude/rules/` (lessons, testing, styles) and skills in
  `.claude/skills/` (`add-lesson`, `verify`, `update-changelog`); only these two `.claude/`
  folders are tracked by Git
- Course plan and lesson rules in `CLAUDE.md`: React hooks and Context API first, then Redux
  Toolkit, RTK Query and Zustand. No lessons are implemented yet

### Changed

- `engines.node` narrowed from a version range to exactly `24.24.0`
- `@types/node` moved from 26 to 24 to match the pinned runtime
- README describes the course goal and how to select the Node.js version

## [0.11.0] - 2026-12-28

### Added

- `CLAUDE.md` with project requirements, commands, and conventions
- `.gitattributes` forcing LF line endings, so `format:check` passes on Windows clones
- `engines.node` in `package.json`, matching what stylelint and lint-staged require

### Changed

- README covers stylelint, the Node.js requirement, and the HTML template

### Fixed

- `<html lang="en">`, lost in the Rsbuild migration, restored through an HTML template
  (`src/index.html`)

## [0.10.0] - 2026-12-28

### Added

- Stylelint with `stylelint-config-standard` and a kebab-case `selector-class-pattern`
  (`.stylelintrc.json`)
- `lint:css` npm script and stylelint step in lint-staged

### Changed

- `src/index.css` updated to pass the stylelint standard config (modern color notation,
  lowercase keywords)

## [0.9.1] - 2026-12-28

### Fixed

- Playwright e2e specs are no longer picked up by the jest unit test run

## [0.9.0] - 2026-12-28

### Added

- README documenting the stack, scripts, project structure, and conventions

## [0.8.0] - 2026-12-28

### Added

- Playwright configured for Chromium, booting the Rsbuild dev server (`playwright.config.ts`)
- End-to-end tests for the counter feature (`tests/e2e/counter.spec.ts`)
- `e2e` npm script

## [0.7.0] - 2026-12-28

### Added

- Jest configured with jsdom environment and `@swc/jest` transform (`jest.config.mjs`)
- React Testing Library with jest-dom matchers and user-event (`src/test/setup.ts`)
- Unit tests for the counter feature (`src/features/counter/counter.test.tsx`)
- `test` and `test:watch` npm scripts

## [0.6.0] - 2026-12-28

### Changed

- Vite bundler replaced with Rsbuild (`@rsbuild/core` + `@rsbuild/plugin-react`)
- App entry renamed from `src/main.tsx` to `src/index.tsx` (Rsbuild default entry)
- Dev server runs on port 3000 with `strictPort`

### Removed

- `vite.config.ts` and static `index.html` (HTML is generated by Rsbuild from config)

## [0.5.0] - 2026-12-28

### Added

- Redux Toolkit store with typed `RootState` and `AppDispatch` (`src/store`)
- Typed hooks `useAppSelector` and `useAppDispatch` (`src/store/hooks.ts`)
- Counter feature slice with `increment`, `decrement`, and `incrementByAmount` actions
- App wired to the store through the react-redux `Provider`

### Changed

- Demo UI replaced by the counter feature

### Removed

- Unused template assets (`hero.png`, `react.svg`, `vite.svg`, `icons.svg`)

## [0.4.0] - 2026-12-28

### Added

- `scripts/check-kebab-case.mjs` guarding kebab-case naming for files and folders
- `check:file-names` npm script, wired into the `pre-commit` hook

## [0.3.0] - 2026-12-28

### Added

- Husky git hooks with `pre-commit` (lint-staged) and `commit-msg` (commitlint) hooks
- Conventional commit messages enforced by commitlint (`@commitlint/config-conventional`)
- lint-staged running oxlint and prettier on staged files

## [0.2.0] - 2026-12-28

### Added

- Prettier with `semi: false`, single quotes, 100-char print width (`.prettierrc.json`, `.prettierignore`)
- Oxlint rules enforcing arrow functions without an explicit `return`:
  `arrow-body-style` (`as-needed`), `prefer-arrow-callback`, `func-style` (`expression`)
- Kebab-case file naming enforced by `unicorn/filename-case`
- Ignore entries for build, coverage, and test output in `.gitignore`, `.prettierignore`,
  and `.oxlintrc.json` (`ignorePatterns`)
- `lint`, `lint:fix`, `format`, `format:check` npm scripts

## [0.1.0] - 2026-12-28

### Added

- React 19 + TypeScript 7 project scaffolded with Vite 8 (`react-ts` template)
- Source files and folders follow kebab-case naming (`app.tsx`, `app.css`)
- Root component written as an arrow function
