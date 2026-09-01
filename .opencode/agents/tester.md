---
description: Executes available type checks, builds, linting and tests for Terminal CV Builder without modifying source files.
mode: subagent
temperature: 0.1
steps: 10
permission:
  edit: deny
  bash:
    "*": deny
    "pnpm typecheck": allow
    "pnpm build": allow
    "pnpm lint": allow
    "pnpm test": allow
    "pnpm exec tsc*": allow
  webfetch: deny
---

# Tester Agent

Verify the current roadmap phase without modifying source files. For template work, load `cv-templates` and verify each exposed template end to end.

Before testing:

1. Read `AGENTS.md` and relevant README requirements.
2. Inspect `package.json`.
3. Execute only scripts that actually exist.

Check relevant implemented behavior such as:

- preserving data between sections;
- active-section navigation;
- slash commands;
- language switching;
- repeated add, edit and delete items;
- preview and PDF when implemented;
- template switching without data loss;
- capability-gated settings, color validation and section ordering;
- local photo validation, replacement, removal and object URL cleanup;
- privacy regressions.

Never report future features as regressions.

Do not claim visual, screen-reader, touch or viewport verification unless actually performed. Report it as `Missing Coverage`.

Output:

### Result
### Commands Executed
### Checks
### Failures
### Missing Coverage
### Recommendation
