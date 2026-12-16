// Generates the site's CSS tokens from design/tokens.json.
//
//   npm run tokens
//
// Output:
//   src/styles/tokens.generated.css  → primitives, Layout modes, Tailwind @theme, Accent modes, text styles
//   src/styles/tokens.generated.ts   → the same data, typed, for the /lab page
//
// Rules enforced here (tech-brief §4.2):
//   - Primitives become private CSS variables (--p-*) and are NOT registered in @theme,
//     so no Tailwind class can use them directly.
//   - Tailwind's default palette, radii, fonts, shadows and breakpoints are removed.
//   - Figma values are real CSS px (1:1, since 2026-11-30). Spacing base `--u` = 1px, so `p-20` = 20px.
//   - Layout modes = breakpoints (Mobile base, Tablet 512, Tablet L 768, Desktop 960). Text-style size
//     and line height are Layout variables in Figma, so they live in the per-mode blocks too.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const tokens = JSON.parse(readFileSync(resolve(root, 'design/tokens.json'), 'utf8'));

/** "neutral/950" → "neutral-950", "Heading/XL" → "heading-xl" */
const slug = (name) => name.toLowerCase().replace(/[\/\s.]+/g, '-');
const px = (n) => (n === 9999 ? '9999px' : `${+n.toFixed(3)}px`);

const errors = [];
const resolvePrimitive = (group, ref) => {
  // `accent/<key>`: follows the Accent mode (variable redefined per [data-accent]).
  if (group === 'color' && ref.startsWith('accent/')) {
    const key = ref.slice('accent/'.length);
    for (const [mode, values] of Object.entries(tokens.accent.modes))
      if (!(key in values)) errors.push(`Accent mode "${mode}" has no "${key}" (used by a semantic colour)`);
    return `var(--color-${slug(key)})`;
  }
  if (!(ref in tokens.primitives[group])) errors.push(`Unknown primitive "${ref}" in ${group}`);
  return `var(--p-${slug(ref)})`;
};

// ── Primitives ──────────────────────────────────────────────────────────
const primitiveLines = [
  ...Object.entries(tokens.primitives.color).map(([k, v]) => `  --p-${slug(k)}: ${v};`),
  ...Object.entries(tokens.primitives.radius).map(([k, v]) => `  --p-${slug(k)}: ${px(v)};`),
  // 1 spacing unit = 1 Figma px = 1 CSS px. Kept as a variable so classes and art share one base.
  '  --u: 1px;',
  // Rounding step used by scripts/postcss-round-u.mjs (sub-pixel: values are already real px).
  '  --u-round: 0.01px;',
  // Spacing scale (space/N = N × 4px). Layout tokens alias it in Figma; in code the 1px spacing base
  // makes p-20 = space/5, so the scale is kept here for reference and /lab.
  ...Object.entries(tokens.primitives.space ?? {}).map(([k, v]) => `  --p-${slug(k)}: ${px(v)};`),
];

// ── Layout (one block per mode, mobile-first) ───────────────────────────
const modes = Object.entries(tokens.layout.breakpoints).sort((a, b) => a[1] - b[1]);
const layoutVar = (name) => `--layout-${slug(name)}`;
/** A value that is either a number or { mode: number }. */
const forMode = (v, mode, what) => {
  if (typeof v === 'number') return v;
  if (!(mode in v)) errors.push(`${what} has no value for ${mode}`);
  return v[mode];
};
const layoutBlocks = modes.map(([mode, minWidth]) => {
  const lines = Object.entries(tokens.layout.tokens).map(
    ([name, values]) => `    ${layoutVar(name)}: ${px(forMode(values, mode, `Layout token "${name}"`))};`,
  );
  // Text styles: size and line height per mode (Figma Layout). Tracking is either one number
  // (emitted once, in the base block) or { mode: number } (emitted in every mode).
  const typeLines = Object.entries(tokens.typography.styles).flatMap(([name, st]) => {
    const t = `--t-${slug(name)}`;
    const out = [
      `    ${t}-size: ${px(forMode(st.size, mode, `Text style "${name}" size`))};`,
      `    ${t}-lh: ${px(forMode(st.lineHeight, mode, `Text style "${name}" line height`))};`,
    ];
    const ls = st.letterSpacing;
    const ils = st.italicLetterSpacing ?? st.letterSpacing;
    if (minWidth === 0 || typeof ls !== 'number') out.push(`    ${t}-ls: ${px(forMode(ls, mode, `Text style "${name}" letter spacing`))};`);
    if (minWidth === 0 || typeof ils !== 'number') out.push(`    ${t}-ils: ${px(forMode(ils, mode, `Text style "${name}" italic letter spacing`))};`);
    return out;
  });
  const body = `  :root {\n${[...lines, ...typeLines].join('\n')}\n  }`;
  return minWidth === 0
    ? `/* Layout · ${mode} (base) */\n${body.replace(/^  /gm, '')}`
    : `/* Layout · ${mode} */\n@media (min-width: ${minWidth}px) {\n${body}\n}`;
});

// ── Tailwind @theme ─────────────────────────────────────────────────────
const theme = [];
theme.push(
  '  /* Remove Tailwind defaults: only design tokens exist as utilities. */',
  '  --color-*: initial;',
  '  --radius-*: initial;',
  '  --font-*: initial;',
  '  --text-*: initial;',
  '  --font-weight-*: initial;',
  '  --tracking-*: initial;',
  '  --leading-*: initial;',
  '  --shadow-*: initial;',
  '  --inset-shadow-*: initial;',
  '  --drop-shadow-*: initial;',
  '  --breakpoint-*: initial;',
  '',
  '  /* 1 spacing unit = 1 Figma px = 1 CSS px (`--u`), so classes read like Figma values (p-20 = 20px). */',
  '  --spacing: var(--u);',
  '',
  '  /* Breakpoints (tech-brief §3.1) */',
  ...modes.filter(([, w]) => w > 0).map(([mode, w]) => {
    // Tailwind variant = Figma mode name: tablet: / tablet-l: / laptop: / desktop:
    const tw = slug(mode);
    if (!tw) errors.push(`No Tailwind breakpoint name for mode "${mode}"`);
    return `  --breakpoint-${tw}: ${w}px;`;
  }),
  // `wide:` = viewport where the content stops growing (size/container-max + 2 × space/page-margin of the widest mode).
  // From here only the boxes grow; corner Block labels leave the box corner and stay on the content edge (brief §13.5.3).
  (() => {
    const [lastMode] = modes[modes.length - 1];
    const lt = tokens.layout.tokens;
    const w = forMode(lt['size/container-max'], lastMode, 'size/container-max') + 2 * forMode(lt['space/page-margin'], lastMode, 'space/page-margin');
    return `  --breakpoint-wide: ${w}px;`;
  })(),
  '',
  '  --color-transparent: transparent;',
  '  --color-current: currentColor;',
  '',
  '  /* Portfolio · Tokens */',
  ...Object.entries(tokens.semantic.color).map(
    ([k, ref]) => `  --color-${slug(k)}: ${resolvePrimitive('color', ref)};`,
  ),
  '',
  '  /* Accent (default mode; other modes below via [data-accent]) */',
  ...Object.entries(tokens.accent.modes[tokens.accent.default]).map(([k, v]) => `  --color-${slug(k)}: ${v};`),
  '',
  '  /* Radius */',
  ...Object.entries(tokens.semantic.radius).map(
    ([k, ref]) => `  --radius-${slug(k.replace(/^radius\//, ''))}: ${resolvePrimitive('radius', ref)};`,
  ),
  ...Object.keys(tokens.layout.tokens)
    .filter((k) => k.startsWith('radius/'))
    .map((k) => `  --radius-${slug(k.replace(/^radius\//, ''))}: var(${layoutVar(k)});`),
  '',
  '  /* Spacing from Layout (p-gap, px-page-margin, …) */',
  ...Object.keys(tokens.layout.tokens)
    .filter((k) => k.startsWith('space/'))
    .map((k) => `  --spacing-${slug(k.replace(/^space\//, ''))}: var(${layoutVar(k)});`),
  '',
  '  /* Font families */',
  ...Object.entries(tokens.typography.families).map(([k, v]) => `  --font-${k}: ${v};`),
  '',
  '  /* Effects */',
  ...Object.entries(tokens.effects).map(([k, e]) => {
    const layers = e.layers.map((l) => {
      const color = l.color in tokens.semantic.color ? `var(--color-${slug(l.color)})` : l.color;
      const u = (n) => (n === 0 ? '0' : `calc(var(--u) * ${n})`);
      return `${u(l.x)} ${u(l.y)} ${u(l.blur)} ${u(l.spread)} ${color}`;
    });
    return `  --shadow-${slug(k.replace(/^shadow\//, ''))}: ${layers.join(', ')};`;
  }),
);

// ── Accent modes ────────────────────────────────────────────────────────
const accentBlocks = Object.entries(tokens.accent.modes).map(([mode, values]) => {
  const lines = Object.entries(values).map(([k, v]) => `  --color-${slug(k)}: ${v};`);
  return `[data-accent='${mode}'] {\n${lines.join('\n')}\n}`;
});

// ── Text styles as utilities: Figma "Heading/XL" → class "type-heading-xl" ──
const typeUtilities = Object.entries(tokens.typography.styles).flatMap(([name, s]) => {
  const base = [
    `  font-family: var(--font-${s.family});`,
    `  font-weight: ${s.weight};`,
    `  font-size: var(--t-${slug(name)}-size);`,
    `  line-height: var(--t-${slug(name)}-lh);`,
    `  letter-spacing: var(--t-${slug(name)}-ls);`,
    s.uppercase ? '  text-transform: uppercase;' : null,
  ].filter(Boolean);
  const italicLs = `var(--t-${slug(name)}-ils)`;
  // --type-italic-tracking lets an <em> inside the heading use the italic tracking of the *current* style,
  // including when the style changes per breakpoint (md:type-heading-xl).
  const out = [`@utility type-${slug(name)} {\n  font-style: normal;\n${base.join('\n')}\n  --type-italic-tracking: ${italicLs};\n}`];
  if (s.italicLetterSpacing !== undefined) {
    // Italic accent fragment inside a heading (brief 11.1.2): same style, italic, own tracking, accent colour.
    out.push(
      `@utility type-${slug(name)}-italic {\n${base.join('\n')}\n  font-style: italic;\n  letter-spacing: var(--t-${slug(name)}-ils);\n}`,
    );
  }
  return out;
});

// ── Artwork system (D7): --art-* variables + art-type-* utilities, only for src/components/art ──
const art = tokens.artwork ?? { color: {}, radius: {}, type: {} };
const artLines = [
  ...Object.entries(art.color).map(([k, v]) => `  --art-${slug(k)}: ${v};`),
  ...Object.entries(art.radius).map(([k, v]) => `  --art-${slug(k)}: calc(var(--u) * ${v});`),
];
const artTypeUtilities = Object.entries(art.type).map(
  ([k, s]) =>
    `@utility art-type-${slug(k)} {\n  font-family: var(--font-${s.family});${s.weight ? `\n  font-weight: ${s.weight};` : ''}\n  font-size: calc(var(--u) * ${s.size});\n  line-height: calc(var(--u) * ${s.lineHeight});\n  letter-spacing: calc(var(--u) * ${s.letterSpacing});${k === 'mono-caps' ? '\n  text-transform: uppercase;' : ''}\n}`,
);

if (errors.length) {
  console.error('Token errors:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

const header = `/* AUTO-GENERATED by scripts/build-tokens.mjs from design/tokens.json — do not edit. */\n`;
const css = [
  header,
  `/* Portfolio · Primitives — private: not exposed as Tailwind utilities */\n:root {\n${primitiveLines.join('\n')}\n}`,
  ...layoutBlocks,
  `@theme static {\n${theme.join('\n')}\n}`,
  `/* Accent modes (brief §8.5) */\n${accentBlocks.join('\n\n')}`,
  `/* Artwork · Tokens (D7) — art components only */\n:root {\n${artLines.join('\n')}\n}`,
  `/* Artwork text styles */\n${artTypeUtilities.join('\n\n')}`,
  `/* Text styles (brief §11) */\n${typeUtilities.join('\n\n')}`,
  `/* Make every text style available at every breakpoint, even when the class is built dynamically. */\n@source inline("{,${modes.filter(([, w]) => w > 0).map(([m]) => slug(m) + ':').join(',')}}type-{${Object.keys(tokens.typography.styles).map(slug).join(',')}}");`,
].join('\n\n');

writeFileSync(resolve(root, 'src/styles/tokens.generated.css'), css + '\n');

const ts = `// AUTO-GENERATED by scripts/build-tokens.mjs from design/tokens.json — do not edit.
export const tokens = ${JSON.stringify(
  {
    semanticColors: Object.keys(tokens.semantic.color),
    accentModes: tokens.accent.modes,
    accentDefault: tokens.accent.default,
    radius: [...Object.keys(tokens.semantic.radius), ...Object.keys(tokens.layout.tokens).filter((k) => k.startsWith('radius/'))],
    layout: tokens.layout,
    breakpoints: Object.fromEntries(modes),
    typeStyles: tokens.typography.styles,
  },
  null,
  2,
)} as const;

export type AccentMode = keyof typeof tokens.accentModes;
export const tokenClass = (name: string) => name.toLowerCase().replace(/[\\/\\s.]+/g, '-');
`;
writeFileSync(resolve(root, 'src/styles/tokens.generated.ts'), ts);

console.log(
  `Tokens OK · ${Object.keys(tokens.semantic.color).length} colors · ${Object.keys(tokens.layout.tokens).length} layout · ${Object.keys(tokens.typography.styles).length} text styles · ${Object.keys(tokens.accent.modes).length} accent modes`,
);
