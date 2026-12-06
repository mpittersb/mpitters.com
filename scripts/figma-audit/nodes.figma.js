// READ-ONLY. Runs inside Figma (use_figma), one call per page (replace __PAGE__ and __SCORE__).
// SCORE=true (Components, Home, Centiment): metrics M3 (raw values), M4 (text without style),
// M5 (detached / instances with style overrides). Every page: usage of variables, styles and
// components, aggregated afterwards for M6 (orphans).
// Out of scope (artworks, outside the design system): layers named "Artwork · …", "Diagram…",
// "Browser frame", "Visual", "Window", everything inside "File structure card", instances of the
// Centiment UI kit (section 05), logos, flags and Concave corner. Their usage still counts for M6.
const PAGE_ID = '__PAGE__';
const SCORE = __SCORE__; // false: only usage (instances, text styles) for M6
const page = await figma.getNodeByIdAsync(PAGE_ID);
if (page?.type !== 'PAGE') return { pageNotFound: PAGE_ID };
await figma.setCurrentPageAsync(page);

const ART_RE = /^(Artwork\b|Art · |Diagram|Browser frame$|Visual$|Window$|File structure (card|diagram)$|Logos$)|[Ss]ticker$/;
// Pending on purpose (not in the code yet): Webflow card of Home Desktop. Skipped until it is built.
const PENDING = new Set(['502:2088']);
// Tool logos inside a "Stack" (ToolStack.astro): brand colours are logo assets, not tokens.
const isBrandLogo = (n) => n.parent?.name === 'Stack' && n.type !== 'INSTANCE';
const EXCL_COMP_RE = /^(Logo|Flag\/|Concave corner|Sticker$|Icon\/(single|multi|ranking|dropdown|image$|opinion|nps|star|csat|open|number|form|contact|file|matrix|group|edit|logic|quotas|settings|more|chevron|radio|display|skip|carry))/;
const KIT = new Set(['Question row', 'Tool rail item', 'Setting row', 'Metric card', 'Token card', 'Library card', 'Feature file tile']);
// Override fields that count only when the overridden value is raw (not a variable or style).
const PAINT_F = new Set(['fills', 'strokes']);
const NUM_F = new Set(['cornerRadius', 'topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom', 'itemSpacing', 'counterAxisSpacing', 'gridRowGap', 'gridColumnGap']);
const TEXT_F = new Set(['fontSize', 'fontName', 'lineHeight', 'letterSpacing', 'textStyleId']);
const FX_F = new Set(['effects', 'effectStyleId']);
// Raw values that the code itself uses as component anatomy (not tokens): allowed.
// Hero.astro: pl-254. Fade: ArtPanel.astro gradient transparent → bg-surface; its stops are bg/surface
// (#f5f5f4) with their own alpha, and Figma cannot bind a gradient stop without losing that alpha.
const ALLOW = new Set(['Pill track.paddingLeft', 'Fade.gradient']);
// Text with several segments is fine when every segment has a style (accent italics).
const unstyledText = (n) => n.type === 'TEXT' && (n.textStyleId === '' || (n.textStyleId === figma.mixed && n.getStyledTextSegments(['textStyleId']).some((s) => !s.textStyleId)));
const RADII = ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius'];
const SPACING = ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom', 'itemSpacing', 'counterAxisSpacing'];
const GRID_SPACING = ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom', 'gridRowGap', 'gridColumnGap'];

const usedVars = {}, usedText = {}, usedFx = {}, instances = {};
const groups = {}; // group -> {fill, stroke, radius, spacing, effect, gradient, text, detached, overrides}
const examples = [];
const bump = (g, k) => { (groups[g] ??= {})[k] = (groups[g][k] ?? 0) + 1; };
const exSeen = {};
const note = (g, k, n) => { bump(g, k); const key = g + k; exSeen[key] = (exSeen[key] ?? 0) + 1; if (exSeen[key] <= 2 && examples.length < 90) examples.push(`${k} · ${g} · ${n.name} #${n.id}`); };
const rawPaint = (n, f) => Array.isArray(n[f]) && !(f === 'fills' ? n.fillStyleId : n.strokeStyleId) && n[f].some((p) => p.visible !== false && p.type === 'SOLID' && !p.boundVariables?.color);
function rawOverride(n, fields) {
  const bv = n.boundVariables ?? {};
  return fields.some((f) =>
    (PAINT_F.has(f) && rawPaint(n, f)) ||
    (f === 'cornerRadius' && 'topLeftRadius' in n && RADII.some((r) => n[r] > 0 && !bv[r])) ||
    (NUM_F.has(f) && f !== 'cornerRadius' && n[f] && n[f] !== figma.mixed && !bv[f]) ||
    (TEXT_F.has(f) && unstyledText(n)) ||
    (FX_F.has(f) && Array.isArray(n.effects) && n.effects.length && !n.effectStyleId));
}
const useVar = (a) => { if (a?.id) usedVars[a.id] = (usedVars[a.id] ?? 0) + 1; };

function collectUsage(n) {
  const bv = n.boundVariables;
  if (bv) for (const v of Object.values(bv)) Array.isArray(v) ? v.forEach(useVar) : useVar(v);
  for (const key of ['fills', 'strokes']) {
    const ps = n[key];
    if (Array.isArray(ps)) for (const p of ps) useVar(p.boundVariables?.color);
  }
  if (Array.isArray(n.effects)) for (const e of n.effects) useVar(e.boundVariables?.color);
  if (typeof n.textStyleId === 'string' && n.textStyleId) usedText[n.textStyleId] = (usedText[n.textStyleId] ?? 0) + 1;
  if (typeof n.effectStyleId === 'string' && n.effectStyleId) usedFx[n.effectStyleId] = (usedFx[n.effectStyleId] ?? 0) + 1;
  if (n.type === 'TEXT' && n.textStyleId === figma.mixed)
    for (const s of n.getStyledTextSegments(['textStyleId'])) if (s.textStyleId) usedText[s.textStyleId] = (usedText[s.textStyleId] ?? 0) + 1;
}

function checkRaw(n, g) {
  const bv = n.boundVariables ?? {};
  for (const key of ['fills', 'strokes']) {
    const ps = n[key];
    if (!Array.isArray(ps) || !ps.length) continue;
    if (key === 'fills' && n.fillStyleId) continue;
    if (key === 'strokes' && (n.strokeStyleId || n.strokeWeight === 0)) continue;
    for (const p of ps) {
      if (p.visible === false) continue;
      if (p.type === 'SOLID' && !p.boundVariables?.color) note(g, key === 'fills' ? 'fill' : 'stroke', n);
      else if (p.type.startsWith('GRADIENT') && !ALLOW.has(n.name + '.gradient')) note(g, 'gradient', n);
    }
  }
  if ('topLeftRadius' in n && RADII.some((r) => n[r] > 0 && !bv[r])) note(g, 'radius', n);
  if ('layoutMode' in n && n.layoutMode !== 'NONE')
    for (const k of n.layoutMode === 'GRID' ? GRID_SPACING : SPACING) {
      if (k === 'itemSpacing' && n.primaryAxisAlignItems === 'SPACE_BETWEEN') continue;
      if (k === 'counterAxisSpacing' && n.layoutWrap !== 'WRAP') continue;
      if (n[k] && !bv[k] && !ALLOW.has(n.name + '.' + k)) note(g, 'spacing', n);
    }
  if (Array.isArray(n.effects) && n.effects.some((e) => e.visible !== false) && !n.effectStyleId) note(g, 'effect', n);
  if (unstyledText(n)) note(g, 'text', n);
}

async function walk(n, ctx) {
  collectUsage(n);
  let { art, inInstance, group } = ctx;
  if (ART_RE.test(n.name) || isBrandLogo(n) || PENDING.has(n.id)) art = true; // pending: usage still counts for M6
  if (n.type === 'COMPONENT_SET' || (n.type === 'COMPONENT' && n.parent?.type !== 'COMPONENT_SET')) {
    group = n.name;
    if (EXCL_COMP_RE.test(n.name) || KIT.has(n.name) || ctx.section05) art = true;
  }
  if (!group && n.parent?.type === 'PAGE') group = n.name;
  else if (ctx.depth === 1 && page.name !== 'Components') group = ctx.group + ' / ' + n.name;
  if (n.type === 'INSTANCE') {
    const main = n.mainComponent;
    const key = main ? main.id : 'missing';
    const setName = main?.parent?.type === 'COMPONENT_SET' ? main.parent.name : main?.name ?? '?';
    instances[key] = instances[key] ?? { key, name: setName, remote: !!main?.remote, set: main?.parent?.type === 'COMPONENT_SET' ? main.parent.id : null, n: 0 };
    instances[key].n++;
    if (main && (EXCL_COMP_RE.test(setName) || KIT.has(setName))) art = true;
    if (SCORE && !inInstance && !art && (page.name !== 'Components' || ctx.inComponent)) {
      if (!main) note(group, 'missingMain', n);
      for (const o of n.overrides ?? []) {
        const target = await figma.getNodeByIdAsync(o.id);
        if (target && rawOverride(target, o.overriddenFields)) { note(group, 'overrides', target); break; }
      }
    }
  } else if (SCORE && !inInstance && !art && n.type !== 'SECTION' && n.type !== 'COMPONENT_SET' && (page.name !== 'Components' || ctx.inComponent || n.type === 'COMPONENT')) {
    if (n.detachedInfo) note(group, 'detached', n);
    checkRaw(n, group);
  }
  if ('children' in n)
    for (const c of n.children)
      await walk(c, { art, inInstance: inInstance || n.type === 'INSTANCE', group, depth: ctx.depth + 1, section05: ctx.section05 || n.id === '371:14421', inComponent: ctx.inComponent || n.type === 'COMPONENT' });
}
for (const c of page.children) await walk(c, { art: false, inInstance: false, group: null, depth: 0, section05: c.id === '371:14421' });

const totals = {};
for (const g of Object.values(groups)) for (const [k, v] of Object.entries(g)) totals[k] = (totals[k] ?? 0) + v;
const compact = Object.entries(groups).map(([g, o]) => g + ' :: ' + Object.entries(o).map(([k, v]) => k + '=' + v).join(' '));
// Usage for M6: component (set) ids with instance counts, text and effect style ids.
const usedComps = {};
for (const i of Object.values(instances)) if (!i.remote) usedComps[i.set ?? i.key] = (usedComps[i.set ?? i.key] ?? 0) + i.n;
if (!SCORE) return { page: page.name, usedComps, usedText: Object.keys(usedText), usedFx: Object.keys(usedFx) };
return { page: page.name, totals, groups: compact, examples, usedComps, usedText: Object.keys(usedText), usedFx: Object.keys(usedFx) };
