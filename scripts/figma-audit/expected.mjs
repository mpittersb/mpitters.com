// Builds what Figma should contain, from design/tokens.json (the source of truth).
// Output: a compact JSON that tokens-diff.figma.js compares against the live Figma file.
// Usage: node scripts/figma-audit/expected.mjs > <file>
import { readFileSync } from 'node:fs';

const t = JSON.parse(readFileSync(new URL('../../design/tokens.json', import.meta.url), 'utf8'));
const MODES = ['Desktop', 'Tablet L', 'Tablet', 'Mobile'];
const ACCENT_MODES = ['blue', 'purple', 'green', 'orange', 'red'];
const FAMILY = { serif: 'Newsreader', sans: 'Inter', mono: 'JetBrains Mono' };
const WEIGHT = { 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'Semi Bold' };

const perMode = (v) => (v && typeof v === 'object' ? MODES.map((m) => v[m]) : MODES.map(() => v));
const slug = (styleName) => 'type/' + styleName.toLowerCase().replace(/\//g, '/');

// Variables: name -> { col: expected collection, v: value | [4 per-mode values], alias?: target name }
const vars = {};
for (const [k, v] of Object.entries(t.primitives.color)) vars['color/' + k] = { col: 'Portfolio · Primitives', v };
for (const [k, v] of Object.entries(t.primitives.radius)) vars[k] = { col: 'Portfolio · Primitives', v };
for (const [k, v] of Object.entries(t.primitives.space)) vars[k] = { col: 'Portfolio · Primitives', v };
for (const [k, v] of Object.entries(FAMILY)) vars['font/family/' + k] = { col: 'Portfolio · Primitives', v };

for (const [k, a] of Object.entries(t.semantic.color))
  vars[k] = { col: 'Portfolio · Tokens', v: t.primitives.color[a], alias: 'color/' + a };
for (const [k, a] of Object.entries(t.semantic.radius))
  vars[k] = { col: 'Portfolio · Tokens', v: t.primitives.radius[a], alias: a };

for (const [k, v] of Object.entries(t.layout.tokens)) vars[k] = { col: 'Layout', v: perMode(v) };

vars['accent'] = { col: 'Accent', v: ACCENT_MODES.map((m) => t.accent.modes[m].accent) };
vars['accent-tint'] = { col: 'Accent', v: ACCENT_MODES.map((m) => t.accent.modes[m]['accent-tint']) };

// Text styles (site system). Italic twin when italicLetterSpacing exists.
const styles = {};
for (const [name, s] of Object.entries(t.typography.styles)) {
  const base = {
    family: FAMILY[s.family],
    size: perMode(s.size),
    lh: perMode(s.lineHeight),
    upper: !!s.uppercase,
  };
  styles[name] = { ...base, style: WEIGHT[s.weight], ls: perMode(s.letterSpacing) };
  vars[slug(name) + '/font-size'] = { col: 'Layout', v: perMode(s.size) };
  vars[slug(name) + '/line-height'] = { col: 'Layout', v: perMode(s.lineHeight) };
  vars[slug(name) + '/letter-spacing'] = { col: 'any', v: perMode(s.letterSpacing) };
  if (s.italicLetterSpacing !== undefined) {
    styles[name + ' Italic'] = { ...base, style: WEIGHT[s.weight] + ' Italic', ls: perMode(s.italicLetterSpacing) };
    vars[slug(name) + '/letter-spacing-italic'] = { col: 'any', v: perMode(s.italicLetterSpacing) };
  }
}

// Artwork system: resolved values only (names under Artwork · Tokens).
const art = {};
for (const [k, v] of Object.entries(t.artwork.color)) art[k] = v;
for (const [k, v] of Object.entries(t.artwork.radius)) art[k] = v;
const artStyles = {};
for (const [k, s] of Object.entries(t.artwork.type))
  artStyles[k] = { family: FAMILY[s.family], size: s.size, lh: s.lineHeight, ls: s.letterSpacing, weight: s.weight ?? 400 };

// Effects: compare the drop-shadow layers (the 1px ring is a stroke in Figma).
const effects = {};
for (const [k, e] of Object.entries(t.effects))
  effects[k] = e.layers.filter((l) => !(l.blur === 0 && l.spread === 1)).map((l) => [l.x, l.y, l.blur, l.spread, l.color]);

// Figma-only variables that are correct by design (not in code): font weights for binding text styles.
const figmaOnly = ['font/weight/'];
// Known pending items (decided 2026-12-05): Webflow card on the Home Desktop artboard, not built in code yet.
const pending = ['color/webflow/500', 'bg/brand-webflow', 'text/brand-webflow', 'text/on-brand-accent'];

process.stdout.write(JSON.stringify({ modes: MODES, accentModes: ACCENT_MODES, vars, styles, art, artStyles, effects, figmaOnly, pending }));
