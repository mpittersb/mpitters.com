# mpitters.com

Portfolio of Matías Pitters. Astro 7 + Tailwind v4 + TypeScript (strict), deployed on Vercel.

## Read first

- `docs/mpitters-design-brief.md`: what to build and the design-system rules (source: Figma file `6UyU7uJY2GH9uU2fCqLLts`).
- `docs/tech-brief.md`: how it is built, and decisions D1–D8 that override the design brief.
- `docs/spec.md`: inventory of pages and components, the Figma node for each one, and open items.

## Rules

- Tokens live in `design/tokens.json`. Never edit `src/styles/tokens.generated.*`; run `npm run tokens`.
- Use only token utilities (`bg-bg-surface`, `text-text-primary`, `rounded-box`, `p-gap`, `type-heading-xl`…).
  Primitives are not available as classes on purpose. Figma values are real CSS px, 1:1 (D13, 2026-11-30): spacing base `--u` = 1px (`p-20` = 20px = `space/5`). **Never write raw `px`** — use Tailwind numbers, `--spacing(N)` in arbitrary values or `calc(var(--u) * N)` in CSS; Layout spacing has named utilities (`p-gap`, `px-page-margin`, `py-pill-inset`…).
- Breakpoints = Figma Layout modes (D13): Mobile < 512 (base) · `tablet:` 512–767 · `tablet-l:` 768–959 · `desktop:` ≥ 960. Each Home/Centiment artboard is set to its mode: read values per artboard.
- Text styles: `type-display-xl|lg|md`, `type-heading-xl|lg|md|sm` (+ `-italic`), `type-title`, `type-body-xl|lg|md|sm`, `type-body-summary` (13, 15 on desktop: summaries and section descriptions), `type-label`, `type-button`, `type-helper`, `type-eyebrow`, `type-meta` (Nav and Footer: 11 on every mode).
  Body copy is never under 13 on any breakpoint: `type-body-lg` (13 on every mode), `type-body-summary` or `type-body-xl`; `type-body-md|sm` are not for copy. Labels, eyebrows, meta and helpers are exempt. Style names are sizes, not HTML levels: the tag comes from the page structure (`<Headline as="h2" style="heading-xl">`). Size and line height change per mode by themselves (Layout variables in Figma).
- Responsive values, token or component (D15). No per-component scale, zoom or unit overrides.
  - **Mode token (`Layout`)**: page rhythm or values shared by unrelated components (page margin, gap, header padding, content inset…). Change in Figma variables + `design/tokens.json`.
  - **Component value per breakpoint**: internal anatomy of one component (e.g. eyebrow → H1 in `HeroHeader`). Scale steps only (`gap-12 tablet:gap-16 desktop:gap-20`), defined only in the component file, listed in its header comment. In Figma: the component's breakpoint variants.
  - **Promotion**: when the same per-breakpoint set is needed by a second unrelated component, it becomes a semantic `Layout` token (ask first).
  - Never at the call site.
  - **Typography: one text style per use, never switched per breakpoint** (no `tablet:type-…`, no per-breakpoint styles in `<Headline>`). Each style already changes size per mode; if a role needs other sizes in a mode, change that style's per-mode values in `design/tokens.json` (design-system change: ask first).
  Rows that reorganise inside a breakpoint use the wrap minimums from the brief (§10.4).
- Italic accent in headlines: `<Headline>` + `<em>` (or `*…*` with `<AccentText>`).
- Illustrations are HTML/CSS components in `src/components/art` (D12, rules in its README). The only raster images are Matías's photos and the colleague avatars in the art (`src/assets/photos`, approved by Matías 2026-12-01).
  Artworks are separate pieces, **outside the design system**: their sizes, insets and placement are plain Tailwind numbers (per breakpoint if needed), never new `design/tokens.json` tokens. The "ask before design-system changes" rule does not apply to values inside or around an artwork.
  Artworks are separate pieces, **outside the design system**: their sizes, insets and placement are plain Tailwind numbers (per breakpoint if needed), never new `design/tokens.json` tokens. The "ask before design-system changes" rule does not apply to values inside or around an artwork.
- Scoped `<style>` classes do not reach child components: position child components with Tailwind classes or `style`.
- Before changing a component, re-read its Figma node (see `docs/spec.md`). Mark anything undecided as PENDIENTE.
- **Change components, not instances.** When a change to a component is requested (spacing, colour, type, size, variant, behaviour…), make it in the component file in `src/components/`, so every use gets it. Never fix it at a single call site with extra classes, `class`/`style` overrides, wrappers or one-off props. If a use genuinely needs to differ, add a named variant or prop to the component instead of an ad-hoc override.
- **If in doubt, ask before editing.** If it is unclear whether a change applies to the component or only to one instance, or which component or variant is meant, stop and ask; do not guess.
- **Design-system decisions are Matías's.** Every requested change is resolved at design-system level (tokens in `design/tokens.json`, components, variants), never as a one-off. When a change touches the design system and the way to do it is not obvious (new token vs existing one, which token or mode, changing a token value that affects other uses, new variant vs changing the base component, a value outside the scale), stop and ask with the options and a recommendation before editing. Do not decide it yourself.
- **Design-system decisions are Matías's.** Every requested change is resolved at design-system level (tokens in `design/tokens.json`, components, variants), never as a one-off. When a change touches the design system and the way to do it is not obvious (new token vs existing one, which token or mode, changing a token value that affects other uses, new variant vs changing the base component, a value outside the scale), stop and ask with the options and a recommendation before editing. Do not decide it yourself.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

- `npm run build` · `npm run check` (types) · `npm run tokens`
- `node scripts/screens.mjs [baseUrl] [outDir]`: full-page screenshots at every artboard width + horizontal-overflow report.

## Documentation

Full documentation: https://docs.astro.build

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
