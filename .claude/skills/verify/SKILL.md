---
name: verify
description: Run every project check (lint, style lint, formatting, file names, build, and the example tests). Use before finishing a change or committing.
---

# Verify

Run each command and report every failure with its output:

```bash
yarn lint
yarn lint:css
yarn format:check
yarn check:file-names
yarn build
```

The tests are examples. Run `yarn test` or `yarn e2e` only when you change code they cover
or the test setup.

Fix causes, not symptoms: do not disable a lint rule or skip a test to get a pass.
