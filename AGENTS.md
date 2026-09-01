# Terminal CV Builder - Development Rules

## Project

Terminal CV Builder is a free, privacy-first CV generator with a terminal-inspired interface.

Read `README.md` for product requirements and roadmap. This file defines repository working rules.

## Core Principles

1. Privacy first.
2. No backend, account or remote CV storage in the MVP.
3. Mouse, keyboard and slash commands are equivalent navigation methods.
4. Slash commands are navigation only, never shell commands.
5. Use strict TypeScript.
6. Prefer simple architecture and minimal dependencies.
7. Accessibility is part of implementation.
8. Do not implement future roadmap features unless requested.

## Privacy

Treat all CV input as sensitive user-provided data.

Do not:

- log CV field values;
- send CV content to external APIs;
- persist CV data remotely;
- place CV values in URLs or query strings;
- use real identifiable people in fixtures or tests.

Use clearly fictional development data.

## CV State

Maintain one coherent typed CV model. Changing the active section must not destroy entered data.

Template presentation is separate from `CVData`. Template settings must be capability-driven, and changing a template must not rewrite authored content, languages or progress.

Photos are optional local presentation data only. They must never be uploaded or persisted, and temporary object URLs must be revoked when photos are replaced or removed.

Do not introduce Redux, Zustand or another state library unless real complexity demonstrates a need.

## Navigation

The application has one active workspace section. Changing sections replaces workspace content rather than appending terminal history.

Mouse, keyboard and slash commands must change the same section state.

## Internationalization

UI language and CV document language are separate concerns. Changing CV language must not automatically translate user-authored content.

## Forms

- Every visible field needs an accessible label.
- Preserve values across navigation.
- Use semantic controls.
- Do not silently discard input.
- Repeated items require stable identity.
- Validation messages must be understandable.

## Harvard / ATS CV

Reusable Harvard/ATS guidance belongs in `.opencode/skills/harvard-cv/SKILL.md`.

Agents working on preview, PDF, pagination or ATS behavior should load that skill when available.

## TypeScript / React

- strict TypeScript;
- avoid `any`;
- use focused functional components;
- separate domain state from presentation;
- avoid premature abstractions;
- prefer browser and React capabilities before adding dependencies.

## Dependencies

Before adding a package:

1. identify the concrete requirement;
2. check if the current stack can solve it reasonably;
3. justify the dependency;
4. consider privacy, accessibility and bundle impact.

PDF dependencies require explicit evaluation.

## `.opencode`

`.opencode/` is development-agent configuration, not React runtime code.

## Verification

Inspect `package.json` before running scripts. Use only scripts that exist.

Potential checks:

```bash
pnpm typecheck
pnpm build
pnpm lint
pnpm test
```

Do not claim visual, browser, screen-reader or mobile verification unless actually performed. Report unverified behavior as `Missing Coverage`.

## Git Safety

Do not automatically commit, push, force-push, destructively reset or rewrite history.

## Agents

Available project subagents:

- `@ui-designer`
- `@frontend`
- `@cv-pdf`
- `@tester`
- `@reviewer`

For template work, use `.opencode/skills/cv-templates/SKILL.md`. `harvard-cv` remains specific to Harvard Classic; preview and PDF renderers may be separate but must receive the same data, presentation and document language.

Workflow arrows are recommendations only. The user or a primary OpenCode agent decides which subagent to invoke. Use only the agents necessary for the task.

## Definition Of Done

A task is complete when:

- requested behavior works;
- entered CV data is preserved;
- privacy rules are respected;
- no out-of-scope feature was added;
- TypeScript introduces no new errors;
- relevant available checks pass;
- accessibility implications were considered;
- no unnecessary dependency was introduced;
- actual verification and missing coverage are reported accurately.
