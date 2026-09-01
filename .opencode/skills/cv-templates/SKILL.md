---
name: cv-templates
description: Use when designing, implementing, testing, or reviewing multiple CV templates, presentation settings, local photos, color controls, preview parity, or template-aware PDF rendering.
---

# CV Templates

Use this skill for the shared rules of the CV template system. `harvard-cv` remains the specialized guidance for Harvard Classic.

## Core Model

Keep one typed `CVData` for authored content and a separate `CVPresentation` for the active template and its settings.

Changing a template or presentation setting must never delete, duplicate, translate, reorder within the data model, or rewrite authored content.

The template registry is the source of truth for template metadata, ATS messaging, defaults and capabilities. Avoid template conditionals scattered through the application.

## Initial Templates

Implement only these templates in the first phase:

- Harvard Classic: one column, monochrome, no photo, high ATS orientation.
- Minimal Professional: restrained accent color, high readability and high ATS orientation.
- Creative Portfolio: optional local photo, stronger visual treatment and a warning that some ATS may handle it less well.

Do not expose a template in the selector until its preview and PDF renderer work.

## Capabilities

Templates declare supported options. The UI must show only compatible options, and reducer actions must reject incompatible values as well.

Use typed settings where possible so unsupported states cannot be represented accidentally. Document section ordering applies only to summary, experience, education, skills and projects. It must not move the identity header, contact block or application navigation.

Prefer accessible Up and Down buttons over drag and drop for section ordering.

## Preview and PDF

HTML preview and PDF renderers may be separate because their rendering primitives differ. They must share the same `CVData`, `CVPresentation`, language, visible-entry rules and formatting decisions.

Every active template must produce:

- selectable text;
- readable pagination;
- useful links when technically possible;
- no clipping;
- a clean print result;
- the active language and presentation settings.

## Color

Offer validated palette values and validate custom colors against the white document surface. Do not use color as the only status indicator, and do not silently accept an unreadable combination.

## Local Photos

Photos are optional and supported only by templates that declare the photo capability.

- Accept only explicit image formats and a documented size limit.
- Validate type, size and decodability before storing a photo.
- Keep the `File` and its object URL in memory only.
- Never upload, persist, log, or put the photo in a URL query string.
- Revoke object URLs when replacing, removing, or abandoning the photo.
- Do not accept remote photo URLs.

## Privacy and Content

Never send CV data or photos to external services. Never invent, translate or rewrite authored content. Template changes affect presentation only.

## Accessibility and Responsive

Controls need semantic labels, visible focus, keyboard and touch operation, and must not rely on color alone. Respect reduced motion. Keep editor and live preview usable on desktop, tablet and mobile.

## Verification

Test template switching, state preservation, capability rejection, color validation, local photo lifecycle, language separation, preview output and PDF output. Manual checks should include responsive layouts, keyboard navigation, print output and the browser Network panel when photo features are involved.
