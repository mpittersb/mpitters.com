// Inlines the expected JSON into a Figma audit script and prints the code to pass to use_figma.
// Usage: node scripts/figma-audit/build.mjs tokens-diff > <file>
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const name = process.argv[2] ?? 'tokens-diff';
const dir = new URL('./', import.meta.url);
const src = readFileSync(new URL(`${name}.figma.js`, dir), 'utf8');
const expected = execFileSync(process.execPath, [fileURLToPath(new URL('expected.mjs', dir))], { encoding: 'utf8' });
process.stdout.write(src.replace('__EXPECTED__', expected));
