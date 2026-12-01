# Art components

Every illustration on the site is built here in HTML + CSS (decision 2026-11-29). The **only** raster images
on the site are the photos of Matías and the colleague avatars used inside the art (`src/assets/photos/avatar-*`, approved 2026-12-01). Logos and icons inside the art are inline SVG markup.

## Rules

1. **One component per Figma artwork**, `PascalCase.astro` (e.g. `ProcessDiagram.astro`). Props only when the art
   really changes per use (e.g. `variant="stacked"`). Copy text lives in the component (it is part of the drawing).
2. **Sizes are Figma px = CSS px (1:1 since 2026-11-30).** Write them as Tailwind numbers (`w-1104`, `gap-12`,
   `rounded-[--spacing(6)]`, `top-37`) or, in plain CSS, `calc(var(--u) * N)` (`--u` = 1px). Never raw `px`, so an
   artwork can still be redrawn smaller by redefining `--u`/`--spacing` on its root (rule 10). Fractional Figma values
   are fine (`w-[--spacing(12.5)]`). Read every number from the Desktop artboard node, not from an older value × a factor.
3. **Colours:**
   - Site system (Portfolio · Tokens, Accent) → normal utilities: `bg-bg-surface`, `text-text-primary`, `text-text-accent`…
   - Artwork system (Artwork · Tokens) → CSS variables `--art-<slug>`: `bg-(--art-bg-muted)`, `border-(--art-border-frame)`,
     `rounded-(--art-radius-tile)`. Full list in `src/styles/tokens.generated.css` ("Artwork · Tokens").
   - A colour that is not a variable in Figma (a raw hex in the artwork) → write the hex as an arbitrary value and leave
     a `/* Figma: raw hex */` note. No new tokens.
4. **Text styles:** site styles → `type-*` utilities (`type-eyebrow`, `type-body-sm`, `type-heading-md`…); Artwork
   styles (`Artwork/UI/12`, `Artwork/UI/14 Strong`, `Artwork/Mono/Caps`…) → `art-type-*` utilities (`art-type-ui-12`,
   `art-type-ui-14-strong`, `art-type-mono-caps`). Strong variants carry their weight; don't add `font-[600]` by hand.
   A text with a raw size in Figma (no style) → `font-sans text-[length:--spacing(N)] leading-[--spacing(N)]`. Fonts: Inter (`font-sans`), Newsreader (`font-serif`),
   JetBrains Mono (`font-mono`). If Figma uses another family, use the closest of those three and note it.
5. **Layout:** reproduce Figma auto-layout with flex/grid. Absolute positioning only where Figma uses it
   (connectors, overlapping cards). Connector lines: borders or inline SVG paths.
6. **Root element:** fixed Figma size (`w-… h-…`) unless the artwork is fluid in Figma; `aria-hidden="true"` on the
   root (the parent `ArtPanel` / `WindowCard` gives the accessible name). No `role`, no `alt` inside.
7. **Responsive:** each artwork has three independent layers, each set per breakpoint with plain Tailwind numbers:
   **box** (the panel: `ArtPanel` `height` / `class`), **inset** (placement inside the box: `artClass`, or an outer
   wrapper inside the art when it must be the same on every use) and **art** (`scale`, rule 10). Move art with
   **padding** on the inset wrapper (`pt-20`, `pb-32`, `max-tablet:pl-40`…), never with `translate`. On a centred axis,
   padding N moves the art N/2 (e.g. `pb-32` = 16 up). The anchor (`align`:
   start / center / end) can also change per breakpoint (`align={{ mobile: 'start', desktop: 'center' }}`). What does not fit is
   cropped by the box. If an artboard draws the art differently (not just smaller), use breakpoint variants or a
   `variant` prop.
8. **Accessibility/perf:** no JS, no images, no external requests.
9. **Font weights:** Tailwind's `font-medium`/`font-bold`… are disabled in this project. Use `font-[500]`, `font-[600]`…
10. **Scale:** an artwork drawn smaller in an artboard gets `scale` on its container (`ArtPanel`, `WindowCard`; inside
    the art via `ArtScale` when the inset must stay unscaled, see `FileStructure`). One value per breakpoint, always
    **relative to the native size** (Desktop drawing), never to the previous breakpoint: scale = width in that artboard /
    native width. Mobile-first: a breakpoint left out keeps the value below it (`{ mobile: 0.72, tablet: 1 }`).
    It uses CSS `zoom`, so text, borders and layout size scale together. Never scale inside the art by hand.
11. **UI windows** (`WindowRespondent`, `WindowBuilder`, `WindowDashboard`, chrome in `BrowserFrame`): the window is
    1104 wide and draws the real Centiment app at a fixed ratio — Respondent 0.85 (1088 / 1280), Builder ≈ 0.72,
    Dashboard 0.754. Every size inside, **text included**, is the real app size × that ratio (measured from app
    screenshots, 2026-11-30). So window texts do **not** use the shared `art-type-*` styles (those are for the small
    illustrations): they are raw sizes (`font-sans text-[length:--spacing(N)] leading-[--spacing(N)]`), and in Figma
    the same texts have explicit sizes with no text style or type variable. Browser chrome title: 9/11.
12. **Artworks are outside the design system** (Matías, 2026-12-01). Each artwork has its own sizes, not tied to the
    site scale: its dimensions, insets and placement in its panel are plain Tailwind numbers, with breakpoint variants
    when they change per mode (e.g. `pl-20 tablet:pl-32 tablet-l:pl-40 desktop:pl-48`). Never add a token to
    `design/tokens.json` for an artwork value. Placement that must be the same on every use lives in the art component
    (see `FileStructure`), not at the call site.
