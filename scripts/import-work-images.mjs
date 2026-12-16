#!/usr/bin/env node
/**
 * Copies the El Patio originals used by the single work pages into src/assets/works/<work>/<key>.<ext>.
 *
 *   unzip ~/Downloads/elpatio-creaciones-completo.zip -d /some/empty/dir
 *   node scripts/import-work-images.mjs /some/empty/dir
 *
 * Source of truth: docs/single-work-handoff/images-map.json (image key → path inside the zip).
 * The work folder comes from the key prefix (sofa → sofar, surv → surveyhoney, …), the same keys
 * src/data/works/encaje.json uses.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = process.argv[2];
if (!src) {
  console.error('Usage: node scripts/import-work-images.mjs <extracted zip dir>');
  process.exit(1);
}

const map = JSON.parse(readFileSync(join(root, 'docs/single-work-handoff/images-map.json'), 'utf8'));
const work = { sofa: 'sofar', surv: 'surveyhoney', eber: 'ebertech', fins: 'finsweet', cent: 'centiment' };

let copied = 0;
const missing = [];
for (const [key, { zipPath }] of Object.entries(map)) {
  const from = join(src, zipPath);
  if (!existsSync(from)) {
    missing.push(zipPath);
    continue;
  }
  const to = join(root, 'src/assets/works', work[key.slice(0, 4)], key + extname(zipPath).toLowerCase());
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
  copied++;
}
console.log(`Copied ${copied} of ${Object.keys(map).length} images.`);
if (missing.length) {
  console.error(`Missing in ${src}:\n  ${missing.join('\n  ')}`);
  process.exit(1);
}
