# Skills and rules

The second half of the project documentation. [CLAUDE.md](../CLAUDE.md) says **what** the project
requires. This page covers how AI agents, and people, work within it.

These rules and skills are a starting base, kept short on purpose. Extend them as the course grows.

- A **rule** is a constraint that applies while working on matching files
- A **skill** is a step-by-step procedure for one task

## Rules

| Rule                                         | Applies to                 |
| -------------------------------------------- | -------------------------- |
| [code style](../.claude/rules/code-style.md) | `src/**`                   |
| [lessons](../.claude/rules/lessons.md)       | `src/lessons/**`           |
| [testing](../.claude/rules/testing.md)       | unit tests and `tests/e2e` |
| [styles](../.claude/rules/styles.md)         | CSS files                  |

Claude Code loads a rule when it works on a file matching the rule's `paths`.

## Skills

| Skill                                                           | Use it to                        |
| --------------------------------------------------------------- | -------------------------------- |
| [add-lesson](../.claude/skills/add-lesson/SKILL.md)             | build a new lesson               |
| [verify](../.claude/skills/verify/SKILL.md)                     | run all checks                   |
| [update-changelog](../.claude/skills/update-changelog/SKILL.md) | record a change and bump version |

In Claude Code, type `/add-lesson`, `/verify` or `/update-changelog`. With other tools, or by hand,
follow the steps in the file.

## Adding your own

- Rule: add `.claude/rules/<topic>.md` with a `paths` list in its front matter
- Skill: add `.claude/skills/<name>/SKILL.md` with `name` and `description` in its front matter
- List it in the table above

Personal settings elsewhere in `.claude/` stay out of Git.
