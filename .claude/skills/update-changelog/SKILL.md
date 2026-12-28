---
name: update-changelog
description: Record a change in CHANGELOG.md and bump the project version. Use after any notable change.
---

# Update the changelog

1. Read the latest entry in `CHANGELOG.md`
2. Pick the version: below 1.0.0, features and tooling bump the minor, fixes bump the patch
3. Add `## [x.y.z] - YYYY-MM-DD` at the top, using `Added`, `Changed`, `Fixed` or `Removed`
4. Say what changed and, when it is not obvious, why
5. Set the same version in `package.json`, then run `yarn install --mode update-lockfile`
