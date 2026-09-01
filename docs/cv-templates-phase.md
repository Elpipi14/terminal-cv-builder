# CV Templates Phase

This phase extends Terminal CV Builder from one document design to a registry of selectable CV templates. It is developed on `feat/cv-templates` and must not change the stable `main` behavior until the full verification checklist passes.

## Goal

The same authored CV information must be previewed and downloaded with different visual designs. A template change affects presentation only.

```text
CVData + CVPresentation + DocumentLanguage
                     |
             Template Registry
                     |
             HTML Preview + PDF
```

There must be one `CVData`. Do not create a Harvard data model, Minimal data model or Creative data model.

## Scope

The first release has three complete templates:

| Template | Visual direction | Photo | Custom color | ATS message |
| --- | --- | --- | --- | --- |
| Harvard Classic | One column, monochrome and formal | No | No | High orientation |
| Minimal Professional | Modern, restrained and readable | No | Yes, validated | High orientation |
| Creative Portfolio | More visual and project-led | Optional | Yes, validated | May be less compatible with some ATS |

Do not expose a template until its preview and PDF renderer are implemented and tested. Technical is a future template, not part of this phase.

## Data and presentation

`CVData` contains only authored information: personal data, contact, experience, education, skills and projects.

`CVPresentation` contains the active template and typed settings:

- `templateId`;
- accent color where supported;
- header variant where supported;
- density;
- separator style;
- allowed document section order;
- local photo for Creative Portfolio only.

The presentation model must be discriminated by template so unsupported state is difficult to represent:

```ts
type CVPresentation =
  | { templateId: 'harvard-classic'; settings: HarvardSettings }
  | { templateId: 'minimal-professional'; settings: MinimalSettings }
  | { templateId: 'creative-portfolio'; settings: CreativeSettings }
```

Changing the template must preserve data, languages and progress. It must not translate user-authored content.

## Registry

The registry is the source of truth for:

- template name and description;
- ATS messaging;
- default presentation;
- supported capabilities;
- valid setting values.

The UI and reducer both enforce capabilities. Hiding an incompatible control is not enough; invalid reducer actions must also be rejected.

Document ordering applies only to:

```text
summary, experience, education, skills, projects
```

Identity and contact remain in the document header. `/about`, `/design`, `/cv` and `/help` are application navigation, not document sections. Reordering uses keyboard and touch-friendly Up and Down buttons instead of drag and drop.

## User interface

Add `/design` to the existing navigation and slash commands. The Design section includes:

- template selector with accessible buttons and compact mini previews;
- template description and ATS message;
- context-sensitive format controls;
- validated accent palette and color picker;
- header, density and separator selectors;
- document ordering controls;
- local photo selection, replacement and removal for Creative Portfolio.

Harvard Classic shows an explanation of its fixed, ATS-oriented design instead of irrelevant disabled controls.

## Color rules

Custom accent values are checked against the white document surface. Invalid values must show a clear message and must not enter presentation state. Color cannot be the only way to communicate status.

Use a small validated palette first. Do not offer arbitrary CSS, gradients, backgrounds or unbounded styling controls.

## Local photo rules

Only Creative Portfolio accepts a photo. The initial supported types are JPEG, PNG and WebP, with a maximum size of 3 MB.

The flow is:

```text
File -> type/size/decode validation -> Object URL -> preview and PDF
```

The file and object URL remain in memory only. Never upload, persist, log or place the photo in a URL. Revoke the object URL when replacing, removing or abandoning the photo. Never accept a remote photo URL.

Before relying on a photo in PDF output, verify browser support for the local object URL source used by `@react-pdf/renderer`.

## Preview and PDF

HTML and PDF renderers can be separate because their component systems differ. They must receive the same data, presentation and document language and use the same visibility and formatting rules.

Every renderer must preserve:

- selectable text;
- useful links when technically possible;
- readable pagination;
- no obvious clipping;
- clean print behavior;
- active template settings and document language.

Harvard Classic continues to use the `harvard-cv` skill. Shared template rules use `cv-templates`.

## Accessibility and responsive behavior

The Design section must work with mouse, keyboard and touch. Every control has a label, visible focus and an accessible state. Do not rely on color alone and respect `prefers-reduced-motion`.

The existing layout remains:

- desktop: editor and preview side by side;
- tablet: compact editor and preview side by side;
- mobile: editor and live preview stacked, with `/cv` available as a dedicated view.

## Implementation order

1. Configure agents and add this skill.
2. Add presentation types, defaults and registry.
3. Route existing Harvard preview and PDF through the registry without visual regression.
4. Add the `/design` selector with Harvard as the initial option.
5. Implement Minimal Professional preview and PDF.
6. Implement validated appearance controls.
7. Validate local image lifecycle and PDF image input.
8. Implement Creative Portfolio preview, PDF and optional photo.
9. Add automated tests, manual checks and documentation.

Suggested commits:

```text
chore: configure CV template workflow
feat: add CV presentation registry
refactor: register Harvard CV template
feat: add minimal professional CV template
feat: add template appearance controls
feat: add creative portfolio template and local photo
test: cover CV templates and local media privacy
docs: document CV template customization
```

## Definition of done

- Three templates are functional in preview and PDF.
- Harvard remains monochrome, one-column and ATS-oriented.
- Switching templates preserves all authored data, languages and progress.
- `CVData` and `CVPresentation` remain separate.
- Unsupported settings cannot enter state.
- Colors are readable on the document surface.
- Photos work only in Creative Portfolio and only locally.
- Object URLs are revoked on replacement and removal.
- Preview and PDF use the same content and active settings.
- PDFs retain selectable text, links where possible and readable pagination.
- Responsive, keyboard, focus, print and Network checks are performed and reported accurately.
- `pnpm typecheck`, `pnpm lint`, `pnpm test` and `pnpm build` pass.
- No Critical or unresolved Important reviewer findings remain.
