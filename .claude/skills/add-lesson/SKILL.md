---
name: add-lesson
description: Add a new course lesson (a React hook, Context API or state manager example). Use when asked to create, add or build a lesson or a demo component.
---

# Add a lesson

1. Inside ./docs folder use specific task number md raw file
2. File can include theoretical questions - provide the answers, if you want with code examples and provide answers inside comments
3. Theoretical section is sorted with questions by complexity so provide examples with the same way
4. Create `src/lessons/task-<task_number>/<lesson-name>/` for each lesson, with exactly two files:
   `index.tsx` (the component) and `index.module.css` (its styles, as a CSS module). Name the
   folder after the topic in kebab-case (`use-state`, `custom-hooks`). Skip tests unless asked
5. Put every lesson of the task into one `task-<task_number>` component, `task-<n>.tsx`
   (for task 1: `task-one.tsx` with `TaskOne`). Import each lesson and render it inside a
   `<section>`, and comment out both the import and the JSX line, with a note at the top saying
   to uncomment one pair to show that lesson in class
6. `src/app.tsx` renders only the task component (`<TaskOne />`), not the individual lessons
7. Tell the mentor what to click and what to watch in the console, in teaching order
8. Run the `verify` skill, then the `update-changelog` skill
