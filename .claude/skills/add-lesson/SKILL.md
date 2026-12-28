---
name: add-lesson
description: Add a new course lesson (a React hook, Context API or state manager example). Use when asked to create, add or build a lesson or a demo component.
---

# Add a lesson

1. Find the topic in the course plan in `CLAUDE.md`. If it is not listed, confirm it first
2. Read `.claude/rules/lessons.md`
3. Create `src/lessons/<nn>-<topic>/` with the component. Skip tests unless asked
4. Make the lesson reachable in the app. If there is no way to switch lessons yet, ask how it
   should work
5. Tell the mentor what to click and what to watch in the console, in teaching order
6. Run the `verify` skill, then the `update-changelog` skill
