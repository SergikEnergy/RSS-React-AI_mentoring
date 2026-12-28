---
paths:
  - 'src/lessons/**'
---

# Lesson rules

- One concept per lesson, and only that lesson's component on screen
- Each lesson is self-contained in `src/lessons/<nn>-<topic>/`, for example
  `src/lessons/01-use-state/`. Tests are not required
- Order the code so it can be explained step by step
- Hook lessons use React only, with no state libraries
- Where timing matters, log to the console with the topic as a prefix, such as
  `[use-effect] mounted`
- In the `useEffect` lesson, use a show/hide button for mount and unmount, and a changing `key`
  for remount
- StrictMode stays on. In development it runs effects twice on mount (setup, cleanup, setup), so
  the lesson must explain the extra log lines
- How students switch between lessons is not decided yet. Ask before adding a router
