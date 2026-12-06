// READ-ONLY. Runs inside Figma (use_figma). Compares local variables, text styles and
// effect styles with the expected JSON built by expected.mjs. Metrics M1 and M2.
// build.mjs replaces __EXPECTED__ with that JSON.
const E = __EXPECTED__;
const TOL = 0.02;

const cols = await figma.variables.getLocalVariableCollectionsAsync();
const colById = new Map(cols.map((c) => [c.id, c]));
const vars = await figma.variables.getLocalVariablesAsync();
const varById = new Map(vars.map((v) => [v.id, v]));
const varByName = new Map();
for (const v of vars) {
  const c = colById.get(v.variableCollectionId).name;
  if (c.startsWith('Artwork')) continue; // artwork names are checked separately
  varByName.set(v.name, v);
}
const artVar = new Map(vars.filter((v) => colById.get(v.variableCollectionId).name === 'Artwork · Tokens').map((v) => [v.name, v]));

const hex = (c) => {
  const h = (x) => Math.round(x * 255).toString(16).padStart(2, '0');
  return '#' + h(c.r) + h(c.g) + h(c.b) + (c.a !== undefined && c.a < 0.999 ? h(c.a) : '');
};
const norm = (x) => (typeof x === 'string' ? x.toLowerCase() : x);
const same = (a, b) =>
  typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) <= TOL : norm(a) === norm(b);
const r2 = (x) => (typeof x === 'number' ? Math.round(x * 100) / 100 : x);

// Resolve a variable in a context: { layout: 'Desktop'|..., accent: 'blue'|... }
function modeFor(col, ctx) {
  if (col.name === 'Layout') return col.modes.find((m) => m.name.split(' · ')[0] === ctx.layout)?.modeId;
  if (col.name === 'Accent') return col.modes.find((m) => m.name.toLowerCase() === ctx.accent)?.modeId;
  return col.modes[0].modeId;
}
function resolve(v, ctx, depth = 0) {
  if (!v || depth > 10) return undefined;
  const col = colById.get(v.variableCollectionId);
  const raw = v.valuesByMode[modeFor(col, ctx)];
  if (raw && typeof raw === 'object' && raw.type === 'VARIABLE_ALIAS') return resolve(varById.get(raw.id), ctx, depth + 1);
  if (raw && typeof raw === 'object' && 'r' in raw) return hex(raw);
  return raw;
}
const directAlias = (v) => {
  const col = colById.get(v.variableCollectionId);
  const raw = v.valuesByMode[col.modes[0].modeId];
  return raw && raw.type === 'VARIABLE_ALIAS' ? varById.get(raw.id)?.name : null;
};

// ---------- M1 · variables ----------
const m1 = { missing: [], wrongValue: [], wrongAlias: [], wrongCollection: [], extra: [], pending: [] };
for (const [name, ex] of Object.entries(E.vars)) {
  const v = varByName.get(name);
  if (!v) { m1.missing.push(name); continue; }
  const colName = colById.get(v.variableCollectionId).name;
  if (ex.col !== 'any' && ex.col !== colName) m1.wrongCollection.push(`${name}: ${colName} → ${ex.col}`);
  let got, want;
  if (ex.col === 'Accent') {
    got = E.accentModes.map((a) => resolve(v, { accent: a, layout: 'Desktop' }));
    want = ex.v;
  } else {
    got = E.modes.map((m) => resolve(v, { layout: m, accent: 'blue' }));
    want = Array.isArray(ex.v) ? ex.v : E.modes.map(() => ex.v);
  }
  if (!want.every((w, i) => same(w, got[i])))
    m1.wrongValue.push(`${name}: figma ${got.map(r2).join(',')} · code ${want.map(r2).join(',')}`);
  if (ex.alias && directAlias(v) !== ex.alias) m1.wrongAlias.push(`${name}: figma @${directAlias(v)} · code @${ex.alias}`);
}
const siteCols = ['Portfolio · Primitives', 'Portfolio · Tokens', 'Layout', 'Accent'];
for (const v of vars) {
  const c = colById.get(v.variableCollectionId).name;
  if (!siteCols.includes(c) || E.vars[v.name] || E.figmaOnly.some((p) => v.name.startsWith(p))) continue;
  if (E.pending.includes(v.name)) m1.pending.push(v.name);
  else m1.extra.push(`${c} / ${v.name}`);
}

// Artwork variables (resolved values only)
const art = { missing: [], wrongValue: [], extraCount: 0 };
for (const [name, want] of Object.entries(E.art)) {
  const v = artVar.get(name);
  if (!v) { art.missing.push(name); continue; }
  const got = resolve(v, { layout: 'Desktop', accent: 'blue' });
  if (!same(want, got)) art.wrongValue.push(`${name}: figma ${r2(got)} · code ${r2(want)}`);
}

// ---------- M2 · text styles ----------
const textStyles = await figma.getLocalTextStylesAsync();
const styleByName = new Map(textStyles.map((s) => [s.name, s]));
const m2 = { missing: [], wrong: [], unbound: [], extra: [], broken: [] };
const fieldPerMode = (s, field, rawVal) => {
  const b = s.boundVariables?.[field];
  if (!b) return { bound: false, vals: E.modes.map(() => rawVal) };
  const v = varById.get(b.id);
  return { bound: true, vals: E.modes.map((m) => resolve(v, { layout: m, accent: 'blue' })) };
};
for (const [name, ex] of Object.entries(E.styles)) {
  const s = styleByName.get(name);
  if (!s) { m2.missing.push(name); continue; }
  const issues = [];
  if (s.fontName.family !== ex.family) issues.push(`family ${s.fontName.family}≠${ex.family}`);
  if (s.fontName.style !== ex.style) issues.push(`weight ${s.fontName.style}≠${ex.style}`);
  if ((s.textCase === 'UPPER') !== ex.upper) issues.push(`uppercase ${s.textCase}`);
  const lhRaw = s.lineHeight.unit === 'PIXELS' ? s.lineHeight.value : s.lineHeight.unit;
  const lsRaw = s.letterSpacing.unit === 'PIXELS' ? s.letterSpacing.value : s.letterSpacing.value + '%';
  const unbound = [];
  for (const [field, raw, want, label] of [
    ['fontSize', s.fontSize, ex.size, 'size'],
    ['lineHeight', lhRaw, ex.lh, 'lh'],
    ['letterSpacing', lsRaw, ex.ls, 'ls'],
  ]) {
    const { bound, vals } = fieldPerMode(s, field, raw);
    if (!bound) unbound.push(label);
    if (!want.every((w, i) => same(w, vals[i]))) issues.push(`${label} figma ${vals.map(r2).join(',')} · code ${want.join(',')}`);
  }
  for (const f of ['fontFamily', 'fontStyle']) if (!s.boundVariables?.[f]) unbound.push(f);
  if (issues.length) m2.wrong.push(`${name}: ${issues.join(' | ')}`);
  if (unbound.length) m2.unbound.push(`${name}: ${unbound.join(',')}`);
}
for (const s of textStyles) {
  if (!E.styles[s.name] && !s.name.startsWith('Artwork/')) m2.extra.push(s.name);
  for (const [f, b] of Object.entries(s.boundVariables || {})) if (!varById.get(b.id)) m2.broken.push(`${s.name}.${f}`);
}

// Artwork text styles: ui-14-strong → Artwork/UI/14 Strong, ui-11-5 → Artwork/UI/11.5, mono-caps → Artwork/Mono/Caps
const artStyleName = (k) => {
  if (k.startsWith('mono-')) return 'Artwork/Mono/' + k.slice(5).replace(/^./, (c) => c.toUpperCase());
  const strong = k.endsWith('-strong');
  const n = k.replace(/^ui-/, '').replace(/-strong$/, '').replace('-', '.');
  return 'Artwork/UI/' + n + (strong ? ' Strong' : '');
};
const artText = { missing: [], wrong: [], brokenBindings: [] };
for (const [k, ex] of Object.entries(E.artStyles)) {
  const s = styleByName.get(artStyleName(k));
  if (!s) { artText.missing.push(artStyleName(k)); continue; }
  const lh = s.lineHeight.unit === 'PIXELS' ? s.lineHeight.value : null;
  const iss = [];
  if (!same(s.fontSize, ex.size)) iss.push(`size ${r2(s.fontSize)}≠${ex.size}`);
  if (!same(lh, ex.lh)) iss.push(`lh ${r2(lh)}≠${ex.lh}`);
  if (!same(s.letterSpacing.value, ex.ls)) iss.push(`ls ${r2(s.letterSpacing.value)}≠${ex.ls}`);
  if (s.fontName.family !== ex.family) iss.push(`family ${s.fontName.family}`);
  if (iss.length) artText.wrong.push(`${s.name}: ${iss.join(' | ')}`);
  for (const [f, b] of Object.entries(s.boundVariables || {})) if (!varById.get(b.id)) artText.brokenBindings.push(`${s.name}.${f}`);
}

// ---------- Effects ----------
const fx = { missing: [], wrong: [], extra: [] };
const effectStyles = await figma.getLocalEffectStylesAsync();
for (const [name, layers] of Object.entries(E.effects)) {
  const s = effectStyles.find((e) => e.name === name);
  if (!s) { fx.missing.push(name); continue; }
  const got = s.effects.filter((e) => e.type === 'DROP_SHADOW').map((e) => {
    const b = e.boundVariables?.color;
    return [e.offset.x, e.offset.y, e.radius, e.spread ?? 0, b ? varById.get(b.id)?.name : hex(e.color)];
  });
  if (JSON.stringify(got) !== JSON.stringify(layers)) fx.wrong.push(`${name}: figma ${JSON.stringify(got)} · code ${JSON.stringify(layers)}`);
}
for (const s of effectStyles) if (!E.effects[s.name]) fx.extra.push(s.name);

const count = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Array.isArray(v) ? v.length : v]));
return {
  summary: { M1: count(m1), artworkVars: count(art), M2: count(m2), artworkText: count(artText), effects: count(fx) },
  M1: m1, artworkVars: art, M2: m2, artworkText: artText, effects: fx,
};
