---
paths:
  - 'src/**'
---

# Code style and project structure

Apply these rules to new code. Keep every module small, focused and easy for students to read.

## Component folders

- Give each component its own kebab-case folder.
- Use this basic component structure:

  ```text
  component-name/
    index.tsx
    index.module.css
    index.test.tsx  # optional; see the testing rule below
  ```

- Keep the component in `index.tsx` and its styles in `index.module.css`.
- Create `index.test.tsx` only when the user explicitly asks for component tests. Utility tests
  are the exception described below.

## Naming and exports

- Use kebab-case for every file and folder name.
- Give files meaningful names that describe their purpose, except for the standard `index` files.
- Each source file has exactly one named export. Move another exported value into its own file.
- Keep helpers and constants local when they are used only by that file.

## Constants and utilities

- Put reusable constants in a `constants/` folder inside the lesson or task that owns them.
- Put reusable utility functions in a `utils/` folder inside the lesson or task that owns them.
- Use a separate, descriptively named kebab-case file for each exported constant or utility.
- Every utility must have a colocated `<utility-name>.test.ts` file, even when component tests
  were not requested.
- Each utility's unit tests must cover at least 80% of its statements, branches, functions and
  lines. Cover normal cases, edge cases and failure cases where applicable.

## Pages

- When a lesson or task has several pages, put the page components in a `pages/` folder inside
  that lesson or task, for example `src/lessons/task-3/pages/`.
- Keep single-page lessons or tasks simple; do not add a `pages/` folder unnecessarily.

## Shared components

- Put general components reused within a lesson or task in a `shared/` folder inside that lesson
  or task, for example `src/lessons/task-3/shared/`.
- Use the standard component folder structure for each shared component.
- Do not move a component into a global shared location while it is used by only one lesson or
  task.

## API modules

- Keep API requests in a separate `api/` folder inside the lesson or task that uses them.
- Do not place request logic directly in components; import the API function instead.
- Give API modules descriptive kebab-case names based on their operation or resource, such as
  `api/get-posts.ts`.
- For examples that need a public API, JSONPlaceholder
  (`https://jsonplaceholder.typicode.com`) is a suitable default. Another publicly available API
  may be used when it fits the lesson better.
- Also you can create some fake api from mock json and evaluate this data with a help of promise API - with SMALL_DELAY maxima 1500ms
