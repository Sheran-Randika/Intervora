# Design System

Premium architectural minimalism: generous whitespace, editorial type, photography first, almost no decoration.

## Colour tokens

Defined once in `src/app/(frontend)/globals.css` (`@theme`) and mirrored in the admin theme (`src/app/(payload)/custom.scss`).

| Token | Hex | Use |
| --- | --- | --- |
| `charcoal` | #1C2522 | primary text, dark sections, primary buttons |
| `ivory` | #F7F5F0 | page background |
| `bronze` | #A78660 | accents, rules, focus ring, *large* text only on ivory |
| `bronze-700` | #7A5F40 | bronze used for small text/links on light backgrounds (AA 5.45:1 on ivory) |
| `sand` | #D9CBB8 | borders, subtle fills, image placeholders |
| `white` | #FFFFFF | cards, inputs |
| `muted` | #686C68 | secondary text (4.9:1 on ivory, 5.3:1 on white – AA) |

Contrast rules: body text is charcoal or muted on ivory/white; on charcoal use ivory/sand. `#A78660` on ivory is 3.1:1 – only for ≥24px text, icons and non-text UI. Bronze on charcoal is 4.65:1 (AA for normal text).

## Typography

* Headings – **Manrope** (`--font-heading`), weights 500–700, tight tracking (-0.02em) on display sizes.
* Body – **Inter** (`--font-sans`), 16px base, 1.6 line height.
* Scale (rem): `display 3.5–5.5 (clamp)`, `h1 2.5–3.5`, `h2 2–2.5`, `h3 1.5`, `h4 1.25`, `body 1`, `small .875`, `eyebrow .75 uppercase +0.16em`.
* Loaded via `next/font/google` with `display: swap` and subsetting.

## Spacing & layout

* 4px base scale (Tailwind defaults). Section padding `py-20 md:py-28 lg:py-32`.
* Container: `max-w-[1440px] px-5 md:px-8 lg:px-12`.
* 12-column grid at `lg`; editorial layouts mix full-bleed images with 5/7 text-image splits.

## Shape, elevation, motion

* Radius: `0` for images and sections, `2px` (`rounded-xs`) for inputs/buttons. No pill cards.
* Elevation: borders (`sand`) instead of shadows; one soft shadow for overlays.
* Motion: `motion` library, 200–500ms, `ease-[cubic-bezier(.2,.7,.2,1)]`, fade/slide ≤ 16px. Everything is disabled under `prefers-reduced-motion`.

## Imagery

Aspect ratios: hero 16:9 (mobile 4:5), category tiles 4:5, product 1:1, project cover 3:2, gallery native. Always `next/image` with `sizes`; LCP image `priority`.

## Components (`src/components/ui`)

shadcn/ui-style, built on Radix primitives: `Button` (primary/secondary/ghost/link, sizes sm/md/lg), `Input`, `Textarea`, `Select` (native for mobile reliability), `Label`, `Checkbox`, `RadioGroup`, `Dialog`, `Sheet`, `Accordion`, `NavigationMenu`, `Badge`, `Breadcrumbs`, `Price`, `Container`, `Section`, `Eyebrow`.

## Accessibility

Visible focus ring: 2px bronze outline with 2px offset. All interactive components keyboard operable; dialogs trap focus; forms use `<label>` + `aria-describedby` for errors; skip link at top of every page.
