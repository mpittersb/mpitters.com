# mpitters.com

Source code of [mpitters.com](https://mpitters.com), the portfolio of Matías Pitters, product designer.

The site is designed in Figma and built in code from the same design system: tokens, text styles and breakpoints are shared between the two, and every component maps to a Figma component.

## Stack

- [Astro 7](https://astro.build): static pages, plus one server route for the contact form
- [Tailwind CSS v4](https://tailwindcss.com), restricted to design-token utilities
- TypeScript (strict)
- [Vercel](https://vercel.com) for hosting, [Resend](https://resend.com) for contact emails

## Getting started

Requires Node 22.23.4 or later.

```bash
npm install
cp .env.example .env   # optional: add a Resend API key to send real emails
npm run dev            # http://localhost:4321 (component catalogue at /lab)
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Regenerates the tokens and builds for Vercel |
| `npm run check` | Type checking |
| `npm run tokens` | Generates CSS and TypeScript from `design/tokens.json` |

Without `RESEND_API_KEY`, the contact form logs submissions in development instead of sending them.

## Structure

```
design/tokens.json        Design tokens (source of truth, mirrors the Figma variables)
docs/                     Design brief, technical brief and component spec (in Spanish)
scripts/                  Token generator, PostCSS plugin, screenshot and Figma audit scripts
src/
  components/
    layout/               Boxes, sections and containers
    ui/                   Buttons, chips, headlines, pills and other primitives
    sections/             Home sections (hero, selected work, map, contact…)
    case-study/           Building blocks of case study pages
    art/                  Illustrations built in HTML and CSS
  content/work/           Work cards on the home page (content collection)
  data/                   Case study copy and data
  pages/                  Routes, including /api/contact
  styles/                 Global CSS and the generated token files
```

## Design tokens

`design/tokens.json` holds primitives, semantic colours, radii, spacing, text styles and the four layout modes. `npm run tokens` turns it into CSS custom properties and a Tailwind `@theme`, so components can only use token utilities such as `bg-bg-surface`, `p-gap` or `type-heading-xl`. Tailwind's default palette and scales are removed on purpose.

Breakpoints match the Figma layout modes: Mobile (< 512), Tablet (512–767), Tablet L (768–959) and Desktop (≥ 960). Text styles and layout tokens change value per mode by themselves, so components do not switch styles per breakpoint.

## Working with AI agents

The code is built with coding agents (Claude Code) working from the Figma file and the briefs; I design, review and decide. [CLAUDE.md](CLAUDE.md) holds the rules every agent follows in this repo: read the Figma node before changing a component, use tokens only, change components rather than single instances, and ask before any design-system decision. The briefs in `docs/` give agents the context they need, and design-system decisions stay with me.
