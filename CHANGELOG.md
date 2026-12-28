# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
