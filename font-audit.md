# Font consistency report

Scope: all of `bilingue/` plus the root `claude.md`. This is a static code review (no browser rendering). Dictionaries (`de/en/fr.json`) contain no typography.

## 1. Font system (what exists)

| Role | Family | Loaded in | Weights/styles loaded | Token |
|---|---|---|---|---|
| Headings | Cormorant Garamond | `src/app/[lang]/layout.tsx:8` | 300, 400, 500, 600 + italic | `--font-title` (`theme.css:28`) |
| Body / UI | Source Sans 3 | `layout.tsx:25` | variable (all weights) | `--font-sans` (`theme.css:29`) |
| Logo only | Caladea | `layout.tsx:17` | 400, 700 | `--font-logo` (no theme token) |

- Three families, all via `next/font/google` (self-hosted, no external requests). No stray `@import`, `<link>` or `.woff` files.
- Headings are assigned globally (`theme.css:73-84`), body on `<body>` (`globals.css:124`). This is a solid base.
- `decisions.md` matches the code.

## 2. Findings, by priority

### High: heading styles are defined but mostly bypassed
`globals.css:81-91` defines `heading-1/2/3`, but:
- `heading-1` and `heading-3` are never used. `heading-2` is used once (`Section.tsx:98`).
- Every other heading hand-rolls its size:

| Heading | Location | Size |
|---|---|---|
| H1 home | `page.tsx:38` | 2.25rem → 4xl → 5xl → 6xl, leading 1.1 |
| H1 hero | `Hero.tsx:53` | clamp(2.5rem, 6vw, 5.25rem), leading 1.02 |
| H2 Section (mobile title) | `Section.tsx:58` | 2xl → 3xl |
| H2 Section | `Section.tsx:98` | 3xl → 4xl → 5xl |
| H2 Clients | `Clients.tsx:118` | 2xl → 3xl, leading-none |
| H2 modal | `ServiceModal.tsx:118` | 3xl → 4xl |
| H3 | `ServiceList.tsx:59`, `RatesList.tsx:24`, `terms/page.tsx:38` | 2xl / xl→2xl / xl |

Result: two different H1 scales and four H2 scales. Same family and weight (600), but sizes, leading and tracking drift. This is the main inconsistency.

### High: five unrelated "uppercase label" styles

| Where | Size | Weight | Tracking |
|---|---|---|---|
| `eyebrow` utility (`globals.css:72`) | 1.25rem | 600 | 0.1em |
| `ContactSection.tsx:46` (an `h2`) | 0.6875rem | 700 | 0.2em |
| `ServiceModal.tsx:113` | text-xs | 700 | 0.2em |
| `Clients.tsx:179` | text-xs | 600 | 0.14em |
| `Logo.tsx:35` | 10px | 400 | 0.08em |

The `eyebrow` utility (20px) is far larger than the other labels. Visually these read as different systems.

### Medium: unused font weights shipped
Cormorant loads 300, 500 and italic, but code only uses 600 (`font-semibold`) and the default 400 (`ContactSection.tsx:51`). No `italic`, `font-light` or `font-medium` is applied to a heading anywhere. Dropping 300, 500 and italic cuts font payload with no visual change.

### Medium: ad-hoc sizes outside the scale
`text-[0.6875rem]`, `text-[0.8125rem]` (`RatesList.tsx:43`), `text-[0.95rem]` (`Clients.tsx:44`), `text-[1.0625rem]`, `text-[1.25rem]` (`PortraitSection.tsx:34`), `text-[1.75rem]`, and `text-[20px]` / `text-[10px]` in `Logo.tsx` (the only place using px rather than rem).

### Low
- Redundant `font-sans` classes (`courses/page.tsx:94-95`, `editing/page.tsx:129-130`, `PortraitSection.tsx:34`, `ContactForm.tsx:31`) since body is already sans. Harmless noise.
- Redundant `font-title` on `h2`/`h3` elements (the global rule already sets it). Harmless but misleading.
- `--font-title` / `--font-sans` list the family name as a fallback (`"Cormorant Garamond"`, `"Source Sans 3"`). `next/font` already generates metric-adjusted fallbacks, so these are redundant. `--font-logo` has no theme token, unlike the other two.
- Cormorant has a small x-height. At 600 weight and 20px (`text-xl` H3s, `ServiceList.tsx:59`, `terms/page.tsx:38`), legibility is the weakest point of the system. Worth a visual check on mobile.

### Stale / housekeeping
- `README.md:21` still says the project uses Geist (default Next scaffold text). Geist is not loaded.
- `globals.css:180-187` has a leftover commented TODO block (a mobile name-size note).
- Unused scaffold SVGs in `public/` (`next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg`).

## 3. What is consistent (keep)
- Exactly one heading family and one body family site-wide; the logo is the only exception, by decision.
- Heading weight is uniformly 600; body weights are only normal/medium/semibold/bold from one variable font.
- No third-party font requests, no FOUT-prone local files.
- Latin subset covers German umlauts, French accents and English.

## 4. Suggested fixes (smallest first)
1. Drop weights 300, 500 and italic from `Cormorant_Garamond` (`layout.tsx:9-10`).
2. Add `--font-logo` to `theme.css` next to the other two tokens.
3. Define one eyebrow scale (keep `eyebrow`, add a `label-sm` utility) and replace the four hand-rolled ones.
4. Pick one H1 (or two named variants: `heading-1` and `heading-hero`), one H2 and one H3, and replace the per-component sizes with the utilities. This is the biggest visual change, so check each page after.
5. Remove the stale README text, the TODO comment and the scaffold SVGs.

Not checked: rendered output, computed styles in the browser, and form-control font inheritance (expected to inherit via Tailwind preflight, but not verified).
