// READ-ONLY. Runs inside Figma (use_figma) on one page (replace __PAGE__).
// For every raw value counted by nodes.figma.js (M3/M4, outside artworks), lists the variables or
// text styles that resolve to the same value in the node's own mode. One candidate = safe to bind;
// several or none = design decision.
const PAGE_ID = '__PAGE__';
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
// Raw values that the code itself uses as component anatomy (not tokens): allowed.
const ALLOW = new Set(['Pill track.paddingLeft']); // Hero.astro: pl-254
// Text with several segments is fine when every segment has a style (accent italics).
const unstyledText = (n) => n.type === 'TEXT' && (n.textStyleId === '' || (n.textStyleId === figma.mixed && n.getStyledTextSegments(['textStyleId']).some((s) => !s.textStyleId)));
const RADII = ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius'];
const SPACING = ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom', 'itemSpacing', 'counterAxisSpacing'];
const GRID_SPACING = ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom', 'gridRowGap', 'gridColumnGap'];

const cols = await figma.variables.getLocalVariableCollectionsAsync();
const colById = new Map(cols.map((c) => [c.id, c]));
const vars = (await figma.variables.getLocalVariablesAsync()).filter((v) => !colById.get(v.variableCollectionId).name.startsWith('Artwork'));
const varById = new Map(vars.map((v) => [v.id, v]));
const hex = (c) => { const h = (x) => Math.round(x * 255).toString(16).padStart(2, '0'); return '#' + h(c.r) + h(c.g) + h(c.b) + (c.a !== undefined && c.a < 0.999 ? h(c.a) : ''); };
function resolve(v, modes, depth = 0) {
  if (!v || depth > 10) return undefined;
  const col = colById.get(v.variableCollectionId);
  const raw = v.valuesByMode[modes[col.id] ?? col.defaultModeId];
  if (raw?.type === 'VARIABLE_ALIAS') return resolve(varById.get(raw.id), modes, depth + 1);
  return raw && typeof raw === 'object' && 'r' in raw ? hex(raw) : raw;
}
const tier = (v) => ({ 'Layout': 0, 'Portfolio · Tokens': 1, 'Accent': 1, 'Portfolio · Primitives': 2 })[colById.get(v.variableCollectionId).name] ?? 3;
function candidates(value, kind, modes) {
  const want = kind === 'color' ? value : Math.round(value * 100) / 100;
  const scopeOk = (v) => kind === 'color' ? v.resolvedType === 'COLOR'
    : v.resolvedType === 'FLOAT' && (kind === 'radius' ? /radius/.test(v.name) : /^(space|size)\//.test(v.name));
  const out = vars.filter(scopeOk).filter((v) => {
    const r = resolve(v, modes);
    return kind === 'color' ? r === want : typeof r === 'number' && Math.abs(r - want) < 0.02;
  });
  out.sort((a, b) => tier(a) - tier(b));
  const best = out.filter((v) => tier(v) === tier(out[0] ?? { variableCollectionId: '' }));
  return best.map((v) => v.name);
}
const textStyles = await figma.getLocalTextStylesAsync();
function styleCandidates(n, modes) {
  if (n.fontName === figma.mixed || n.fontSize === figma.mixed) return ['(mixed)'];
  const lh = n.lineHeight.unit === 'PIXELS' ? n.lineHeight.value : null;
  return textStyles.filter((s) => {
    if (s.fontName.family !== n.fontName.family || s.fontName.style !== n.fontName.style) return false;
    const b = s.boundVariables ?? {};
    const size = b.fontSize ? resolve(varById.get(b.fontSize.id), modes) : s.fontSize;
    const slh = b.lineHeight ? resolve(varById.get(b.lineHeight.id), modes) : s.lineHeight.value;
    return Math.abs(size - n.fontSize) < 0.02 && (lh === null || Math.abs(slh - lh) < 0.06);
  }).map((s) => s.name);
}

const rows = [];
const push = (g, n, prop, value, cands) => rows.push(`${g} | ${n.name} #${n.id} | ${prop}=${value} | ${cands.length ? cands.join(' / ') : '—'}`);
function check(n, g) {
  const modes = {};
  for (const [cid, mid] of Object.entries(n.resolvedVariableModes ?? {})) modes[cid] = mid;
  const bv = n.boundVariables ?? {};
  for (const key of ['fills', 'strokes']) {
    const ps = n[key];
    if (!Array.isArray(ps) || !ps.length) continue;
    if (key === 'fills' && n.fillStyleId) continue;
    if (key === 'strokes' && (n.strokeStyleId || n.strokeWeight === 0)) continue;
    for (const p of ps) {
      if (p.visible === false || p.type !== 'SOLID' || p.boundVariables?.color) continue;
      const c = hex({ ...p.color, a: p.opacity ?? 1 });
      push(g, n, key === 'fills' ? 'fill' : 'stroke', c, candidates(c, 'color', modes));
    }
  }
  if ('topLeftRadius' in n) {
    const raw = RADII.filter((r) => n[r] > 0 && !bv[r]);
    if (raw.length) push(g, n, raw.length === 4 ? 'radius' : 'radius(' + raw.join(',') + ')', n[raw[0]], candidates(n[raw[0]], 'radius', modes));
  }
  if ('layoutMode' in n && n.layoutMode !== 'NONE')
    for (const k of n.layoutMode === 'GRID' ? GRID_SPACING : SPACING) {
      if (k === 'itemSpacing' && n.primaryAxisAlignItems === 'SPACE_BETWEEN') continue;
      if (k === 'counterAxisSpacing' && n.layoutWrap !== 'WRAP') continue;
      if (n[k] && !bv[k] && !ALLOW.has(n.name + '.' + k)) push(g, n, k, n[k], candidates(n[k], 'space', modes));
    }
  if (Array.isArray(n.effects) && n.effects.some((e) => e.visible !== false) && !n.effectStyleId) push(g, n, 'effect', n.effects.map((e) => e.type).join('+'), []);
  if (unstyledText(n)) {
    const desc = n.fontName === figma.mixed ? 'mixed' : `${n.fontName.family} ${n.fontName.style} ${n.fontSize}/${n.lineHeight.unit === 'PIXELS' ? Math.round(n.lineHeight.value * 100) / 100 : n.lineHeight.unit}`;
    push(g, n, 'text', desc, styleCandidates(n, modes));
  }
}
async function walk(n, ctx) {
  let { art, group } = ctx;
  if (PENDING.has(n.id)) return;
  if (ART_RE.test(n.name) || isBrandLogo(n)) art = true;
  if (n.type === 'COMPONENT_SET' || (n.type === 'COMPONENT' && n.parent?.type !== 'COMPONENT_SET')) {
    group = n.name;
    if (EXCL_COMP_RE.test(n.name) || KIT.has(n.name) || ctx.section05) art = true;
  }
  if (!group && n.parent?.type === 'PAGE') group = n.name;
  else if (ctx.depth === 1 && page.name !== 'Components') group = ctx.group + ' / ' + n.name;
  if (n.type === 'INSTANCE') {
    // M5: raw overrides on top-level instances (outside artworks), with value and candidates
    const main = n.mainComponent;
    const setName = main?.parent?.type === 'COMPONENT_SET' ? main.parent.name : main?.name ?? '?';
    if (art || EXCL_COMP_RE.test(setName) || KIT.has(setName) || (page.name === 'Components' && !ctx.inComponent)) return;
    for (const o of n.overrides ?? []) {
      const t = await figma.getNodeByIdAsync(o.id);
      if (!t) continue;
      const before = rows.length;
      const f = new Set(o.overriddenFields);
      const keep = (prop) => f.has(prop) || (prop === 'radius' && [...f].some((x) => /Radius/.test(x)));
      const sub = [];
      const save = rows.splice(0);
      check(t, group);
      for (const r of rows.splice(0)) {
        const prop = r.split(' | ')[2].split('=')[0].replace(/\(.*\)/, '');
        const map = { fill: 'fills', stroke: 'strokes', text: 'textStyleId', effect: 'effects' };
        if (keep(map[prop] ?? prop) || (prop === 'text' && [...f].some((x) => /font|lineHeight|letterSpacing|textStyle/.test(x)))) sub.push(r.replace(' | ', ` | override in ${n.name} > `));
      }
      rows.push(...save, ...sub);
    }
    return;
  }
  if (!art && n.type !== 'SECTION' && n.type !== 'COMPONENT_SET' && (page.name !== 'Components' || ctx.inComponent || n.type === 'COMPONENT')) check(n, group);
  if ('children' in n) for (const c of n.children) await walk(c, { art, group, depth: ctx.depth + 1, section05: ctx.section05 || n.id === '371:14421', inComponent: ctx.inComponent || n.type === 'COMPONENT' });
}
for (const c of page.children) await walk(c, { art: false, group: null, depth: 0, section05: c.id === '371:14421' });
return { page: page.name, count: rows.length, rows };
