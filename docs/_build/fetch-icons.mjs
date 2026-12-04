// Inlines glyphfox icons at build time so the site makes no runtime icon request.
// glyphfox is not a dependency of Monsoon: install it in any scratch folder and run
//   GLYPHFOX_DIR=/path/to/node_modules/glyphfox node docs/_build/fetch-icons.mjs
// The result is committed as docs/_build/icons.json, which lib.mjs reads.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = process.env.GLYPHFOX_DIR;
if (!dir) {
  console.error('Set GLYPHFOX_DIR to the folder of an installed glyphfox package');
  process.exit(1);
}
const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
const glyphfox = await import(pathToFileURL(resolve(dir, pkg.exports['.'].import.default)).href);
const names = [
  'brand-github', 'brand-linkedin', 'search', 'sun', 'moon', 'monitor', 'menu', 'x', 'chevron-right', 'chevron-down',
  'arrow-right', 'arrow-left', 'star', 'copy', 'check', 'hash', 'file', 'package', 'code', 'book', 'rocket', 'layers',
  'clock', 'external-link', 'tablet', 'smartphone', 'eye', 'globe', 'umbrella', 'droplet', 'palette', 'cloud-rain',
];
const icons = {};
for (const n of names) icons[n] = glyphfox.toSvg(n, { size: 18 }).replace(/\s+/g, ' ').trim();
writeFileSync(new URL('./icons.json', import.meta.url), `${JSON.stringify({ glyphfox: pkg.version, icons }, null, 1)}\n`);
console.log(`docs/_build/icons.json: ${names.length} icons from glyphfox ${pkg.version}`);
