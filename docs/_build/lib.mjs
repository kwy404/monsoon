// Shared helpers for the Monsoon docs build: paths, escaping, a tiny inline
// markup, Shiki highlighting inside VS Code style frames, icons and the two
// page shells (the landing shell and the documentation app shell).
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { wcDefs } from './art-wc.mjs';

export const BUILD = dirname(fileURLToPath(import.meta.url));
export const DOCS = join(BUILD, '..');
export const ROOT = join(DOCS, '..');
export const SITE = 'https://kwy404.github.io/monsoon/';
export const REPO = 'https://github.com/kwy404/monsoon';
export const NPM = 'https://www.npmjs.com/package/monsooncss';
export const CDN = 'https://cdn.jsdelivr.net/npm/monsooncss';
export const VOODOO = 'https://cdn.jsdelivr.net/npm/voodoojs@1.0.0/dist/voodoo.full.min.js';
export const VOODOO_REPO = 'https://github.com/kwy404/Voodoo.js';
export const AUTHOR_GH = 'https://github.com/kwy404';
export const AUTHOR_LI = 'https://www.linkedin.com/in/alexandre-silva-173687256/';
export const LASTMOD = '2026-12-04';
export const VERSION = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version;
export const INDEX = JSON.parse(readFileSync(join(ROOT, 'scripts/classes.json'), 'utf8'));
export const BASE_COUNT = INDEX.classes.length;
export const VARIANT_COUNT = INDEX.classes.reduce((n, c) => n + c.variants.length, 0);
export const fmt = (n) => n.toLocaleString('en-US');

// Values filled in by build.mjs before pages render.
export const STATE = {
  brotli: '',
  gzip: '',
  stars: null,
  components: [],
  groups: [],
  nav: [],
  flat: [],
  guides: [],
};

// ---- Languages ----
// The landing page is written in four languages from i18n/<lang>.json; the
// documentation pages are in English and use the English shell.

export const LANGS = ['en', 'pt', 'es', 'ja'];
const STRINGS = Object.fromEntries(LANGS.map((l) => [l, JSON.parse(readFileSync(join(BUILD, 'i18n', `${l}.json`), 'utf8'))]));
let LANG = 'en';
export const setLang = (l) => {
  LANG = l;
};
export const lang = () => LANG;
export const strings = (l = LANG) => STRINGS[l];
const L = () => STRINGS[LANG].shell;
/** The home page of a language, relative to the site root. */
export const homeOf = (l) => (l === 'en' ? 'index.html' : `${l}/index.html`);

// ---- Relative links ----
// Pages live at different depths (index.html, components/btn.html), so every
// internal link goes through u(), which prefixes "../" as needed.

let PREFIX = '';
let CURRENT = 'index.html';
export function at(file) {
  CURRENT = file;
  PREFIX = '../'.repeat(file.split('/').length - 1);
}
export const current = () => CURRENT;
export const u = (p = '') => (/^(https?:|mailto:|#)/.test(p) ? p : PREFIX + p);

// ---- Asset version ----
// Pages ask for the site's own scripts and stylesheets with ?v=<hash of their sources>, so a
// browser that cached an old site.js never runs it against a new page. One version covers site.js,
// site.css, seasons.js, the Monsoon build files in docs/ and the showcase apps' scripts.
const STAMP = /\?v=[0-9a-f]{10}/g;
let VERSION_CACHE;
export function assetVersion() {
  if (VERSION_CACHE) return VERSION_CACHE;
  const files = ['site.css', 'site.js', 'seasons.js', 'monsoon.min.css', 'monsoon.js', 'monsoon-arbitrary.js'];
  const apps = join(DOCS, 'showcase');
  if (existsSync(apps)) for (const d of readdirSync(apps, { withFileTypes: true })) if (d.isDirectory() && existsSync(join(apps, d.name, 'app.js'))) files.push(`showcase/${d.name}/app.js`);
  const h = createHash('sha256');
  for (const rel of files) if (existsSync(join(DOCS, rel))) h.update(readFileSync(join(DOCS, rel), 'utf8').replace(/\r\n/g, '\n').replace(STAMP, ''));
  VERSION_CACHE = h.digest('hex').slice(0, 10);
  return VERSION_CACHE;
}
/** Like u(), for the site's own scripts and stylesheets: adds ?v=. */
export const uv = (p) => `${u(p)}?v=${assetVersion()}`;
/** Adds ?v= to the local Monsoon, site and app files a standalone page loads (../monsoon.min.css, app.js). */
export const withVersions = (html) =>
  html.replace(/((?:href|src)=")((?:\.\.\/)*monsoon(?:\.min\.css|\.js)|app\.js)(\?v=[0-9a-f]{10})?"/g, (m, a, name) => `${a}${name}?v=${assetVersion()}"`);

// ---- Shiki ----

const SHIKI = process.env.SHIKI_PATH || 'C:/Users/Hadouken Game Center/own/graphemely/node_modules/shiki/dist/index.mjs';
const { createHighlighter } = await import(pathToFileURL(SHIKI).href);
const CODE_LANGS = ['bash', 'html', 'css', 'js', 'ts', 'jsx', 'tsx', 'json', 'vue', 'svelte', 'astro', 'blade', 'php', 'python', 'ruby', 'erb', 'jinja', 'yaml', 'toml'];
export const highlighter = await createHighlighter({ themes: ['light-plus', 'dark-plus'], langs: CODE_LANGS });

// ---- Text ----

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Inline markup: `code`, **bold**, [text](url). Everything else is escaped. */
export function md(text) {
  const parts = String(text).split(/(`[^`]+`)/g);
  return parts
    .map((part) => {
      if (part.startsWith('`') && part.endsWith('`') && part.length > 1) return `<code>${esc(part.slice(1, -1))}</code>`;
      return esc(part)
        .replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
        .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, href) => `<a href="${href}">${t}</a>`);
    })
    .join('');
}

/** Plain text version of inline markup, for meta tags, JSON-LD and search. */
export const plain = (text) =>
  String(text).replace(/`([^`]+)`/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

export const slug = (s) =>
  String(s).toLowerCase().replace(/<[^>]+>/g, '').replace(/`/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ---- Code frames ----

const label = (text, bg, fg = '#ffffff', size = 7.2) =>
  `<svg class="file-icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><rect width="16" height="16" rx="3" fill="${bg}"/><text x="8" y="11.2" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="${size}" font-weight="700" fill="${fg}">${text}</text></svg>`;
const ICONS = {
  js: label('JS', '#f1dd35', '#1e1e1e'),
  ts: label('TS', '#3178c6'),
  jsx: label('JSX', '#58c4dc', '#1e1e1e', 5.6),
  tsx: label('TSX', '#3178c6', '#ffffff', 5.6),
  json: label('JSON', '#cbcb41', '#1e1e1e', 4.6),
  html: label('&lt;/&gt;', '#e44d26', '#ffffff', 6),
  css: label('#', '#42a5f5'),
  vue: label('V', '#41b883'),
  svelte: label('S', '#ff3e00'),
  astro: label('A', '#bc52ee'),
  blade: label('B', '#f55247'),
  php: label('php', '#777bb3', '#ffffff', 6),
  py: label('py', '#3572a5', '#ffffff', 6.6),
  erb: label('rb', '#cc342d', '#ffffff', 6.6),
  jinja: label('dj', '#0c4b33', '#ffffff', 6.6),
  yaml: label('yml', '#cb171e', '#ffffff', 5.6),
  toml: label('tml', '#9c4221', '#ffffff', 5.6),
  terminal:
    '<svg class="file-icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><rect x=".5" y="1.5" width="15" height="13" rx="2.5" fill="none" stroke="currentColor"/><path d="m4 5.5 2.5 2.5L4 10.5M8 10.5h4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
export function fileIcon(name) {
  if (/blade\.php$/.test(name)) return ICONS.blade;
  const ext = /\.(\w+)$/.exec(name)?.[1] ?? name;
  const key = { mjs: 'js', cjs: 'js', mts: 'ts', htm: 'html', twig: 'html', python: 'py', rb: 'erb', ruby: 'erb', yml: 'yaml' }[ext] ?? ext;
  return ICONS[key] ?? ICONS.html;
}
export const termIcon = () => ICONS.terminal;

const COPY_SVG =
  '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M4 4V1.5A1.5 1.5 0 0 1 5.5 0h7A1.5 1.5 0 0 1 14 1.5v9a1.5 1.5 0 0 1-1.5 1.5H10v2.5A1.5 1.5 0 0 1 8.5 16h-7A1.5 1.5 0 0 1 0 14.5v-9A1.5 1.5 0 0 1 1.5 4H4Zm1.5 0h3A1.5 1.5 0 0 1 10 5.5v5h2.5V1.5h-7V4Zm-4 1.5v9h7v-9h-7Z"/></svg>';
export const copyButton = (id, what) =>
  `<button type="button" class="code-copy" data-copy-from="#${id}" aria-label="Copy ${esc(what)}">${COPY_SVG}<span>Copy</span></button>`;

let counter = 0;
export const resetIds = () => {
  counter = 0;
};
export const uid = (p = 'u') => `${p}-${++counter}`;

const promptLines = (source) => ({
  line(node, line) {
    const text = source.split('\n')[line - 1] ?? '';
    if (text.trim() && !text.trim().startsWith('#')) this.addClassToHast(node, 'cmd');
  },
});

/** Highlighted <pre> only. v-pre keeps Voodoo away from braces in code. */
export function pre(source, lang, { id, labelText = 'Code sample', numbered = true } = {}) {
  const shell = lang === 'bash';
  const realId = id || `code-${++counter}`;
  const html = highlighter
    .codeToHtml(source.replace(/\n+$/, ''), {
      lang: LANGS.includes(lang) ? lang : 'text',
      themes: { light: 'light-plus', dark: 'dark-plus' },
      defaultColor: false,
      transformers: shell ? [promptLines(source)] : [],
    })
    .replace('<pre class="shiki', `<pre v-pre id="${realId}" class="${shell ? 'term ' : numbered ? 'numbered ' : ''}shiki`)
    .replace(' tabindex="0"', ` tabindex="0" aria-label="${esc(labelText)}"`);
  return { id: realId, html };
}

const bar = (inner) => `<div class="window-bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>${inner}</div>`;
export const windowBar = bar;

/** A VS Code style editor window around a highlighted code sample. */
export function code(source, lang, title, { cls = '' } = {}) {
  if (lang === 'bash') return terminal(source, title);
  const { id, html } = pre(source, lang, { labelText: `${title} code` });
  return (
    `<figure class="window ${cls}" data-lang="${lang}">` +
    bar(`<span class="ed-tab active">${fileIcon(title.includes('.') ? title : lang)}<span>${esc(title)}</span></span>${copyButton(id, `${title} code`)}`) +
    `${html}</figure>`
  );
}

/** A VS Code style integrated terminal around shell commands, with optional output. */
export function terminal(source, title = 'bash', output = '') {
  const { id, html } = pre(source, 'bash', { labelText: 'Terminal commands' });
  return (
    `<figure class="window" data-lang="bash">` +
    bar(`<span class="panel-tab">Terminal</span><span class="panel-shell">${ICONS.terminal}<span>${esc(title)}</span></span>${copyButton(id, 'command')}`) +
    `${html}${output ? `<pre class="term-out" aria-label="Command output"><code>${output}</code></pre>` : ''}</figure>`
  );
}

// ---- Icons ----

export function icon(name) {
  return readFileSync(join(ROOT, 'assets/icons', `${name}.svg`), 'utf8')
    .replace(/<title>[^<]*<\/title>/, '')
    .replace('<svg ', '<svg aria-hidden="true" focusable="false" ')
    .trim();
}

// Icons come from glyphfox (https://github.com/kwy404/glyphfox), inlined at build
// time from icons.json (see fetch-icons.mjs) so the site makes no icon request.
const GF = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'icons.json'), 'utf8')).icons;
const gf = (name, size = 18) =>
  GF[name]
    .replace(/ class="[^"]*"/, '')
    .replace(' xmlns="http://www.w3.org/2000/svg"', '')
    .replace(/width="d+" height="d+"/, `width="${size}" height="${size}" focusable="false"`);
const svg = (d, size = 18) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
export const I = {
  github: gf('brand-github'),
  search: gf('search'),
  sun: gf('sun'),
  moon: gf('moon'),
  system: gf('monitor'),
  menu: gf('menu', 20),
  close: gf('x', 20),
  chevron: gf('chevron-right', 14),
  chevronDown: gf('chevron-down', 14),
  arrowRight: gf('arrow-right', 16),
  arrowLeft: gf('arrow-left', 16),
  star: gf('star', 14),
  copy: gf('copy', 15),
  check: gf('check', 15),
  hash: gf('hash', 15),
  page: gf('file', 15),
  box: gf('package', 15),
  code: gf('code', 15),
  book: gf('book', 15),
  rocket: gf('rocket', 15),
  layers: gf('layers', 15),
  clock: gf('clock', 15),
  external: gf('external-link', 14),
  monitor: gf('monitor', 16),
  tablet: gf('tablet', 16),
  phone: gf('smartphone', 16),
  eye: gf('eye', 15),
  linkedin: gf('brand-linkedin', 16),
  globe: gf('globe', 16),
  umbrella: gf('umbrella', 18),
  droplet: gf('droplet', 16),
  palette: gf('palette', 18),
  rain: gf('cloud-rain', 18),
};
// The old hand drawn set stays available for the few spots that need a custom glyph.
export const svgIcon = svg;

export const logo = (size = 28) =>
  `<img src="${u('assets/favicon.svg')}" width="${size}" height="${size}" alt="" class="shrink-0">`;

const ICON_FALLBACK = {
  'no-build': 'no-build', cdn: 'cdn', purge: 'purge', accessibility: 'accessibility', 'dark-mode': 'dark-mode',
  'seed-theme': 'seed-theme', 'container-queries': 'container-queries', responsive: 'variants', palette: 'seed-theme',
  'css-variables': 'seed-theme', 'grid-layout': 'utility-classes', 'native-components': 'familiar-classes',
};
export const MISSING_ART = new Set();

/** Line art that swaps with the color scheme; falls back to a stock icon until the art exists. */
export function art(name, cls = '') {
  const has = existsSync(join(ROOT, 'assets/art/light', `${name}.svg`)) && existsSync(join(ROOT, 'assets/art/dark', `${name}.svg`));
  if (!has) {
    MISSING_ART.add(name);
    return `<span class="art art-missing ${cls}" aria-hidden="true">${icon(ICON_FALLBACK[name] || 'utility-classes')}</span>`;
  }
  return `<span class="art ${cls}" aria-hidden="true"><img class="art-light" src="${u(`assets/art/light/${name}.svg`)}" alt="" width="160" height="120" loading="lazy" decoding="async"><img class="art-dark" src="${u(`assets/art/dark/${name}.svg`)}" alt="" width="160" height="120" loading="lazy" decoding="async"></span>`;
}

// ---- Theme, header, search, footer ----

// Forced dark modes (Opera GX, Chromium auto dark, Samsung Internet) repaint
// light pages unless the page says "only light". The script resolves the theme
// before paint, keeps the meta tag and the inline color-scheme in step with it
// and re-applies the site pigment the visitor picked in the paint tin.
export const THEME_HEAD = `<meta name="color-scheme" content="light dark">
<script>(function(){var r=document.documentElement,q=matchMedia('(prefers-color-scheme: dark)');try{var t=localStorage.getItem('voodoo:theme');try{t=JSON.parse(t)}catch(e){}if(t==='light'||t==='dark')r.setAttribute('data-theme',t);var s=localStorage.getItem('monsoon:pigment');if(s&&/^#[0-9a-f]{6}$/i.test(s))r.style.setProperty('--seed',s)}catch(e){}function m(){var a=r.getAttribute('data-theme'),d=a?a==='dark':q.matches,c='only '+(d?'dark':'light'),e=document.querySelector('meta[name=color-scheme]');if(r.style.colorScheme!==c)r.style.colorScheme=c;if(e&&e.content!==c)e.content=c}m();new MutationObserver(m).observe(r,{attributes:true,attributeFilter:['data-theme','style']});if(q.addEventListener)q.addEventListener('change',m);document.addEventListener('DOMContentLoaded',m)})();</script>`;

export const themeButton = (extra = '') =>
  `<button type="button" class="theme-btn icon-btn ${extra}" data-theme-toggle aria-label="Switch the theme" title="Theme">
  <span class="ti ti-system">${I.system}</span><span class="ti ti-light">${I.sun}</span><span class="ti ti-dark">${I.moon}</span>
</button>`;

/** A custom hue slider (role slider) that emits a "pick" event with an oklch() seed. Behavior lives in site.js. */
export const hueSlider = (label, onPick, cls = '') =>
  `<span class="wc-hue ${cls}" data-hue role="slider" tabindex="0" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="359" aria-valuenow="250" aria-valuetext="Hue 250" @pick="${onPick}"><span class="wc-hue-thumb" aria-hidden="true"></span></span>`;

/**
 * A custom listbox (button plus list of options) that replaces a native select.
 * site.js opens it, moves the active option with the arrow keys and emits a
 * "pick" event with the chosen value; `onPick` assigns it.
 */
export function listbox({ id, label, model, options, onPick }) {
  return `<div class="wc-listbox" data-listbox :data-value="${model}" @pick="${onPick}">
  <span id="${id}-l" class="sr-only">${esc(label)}</span>
  <button type="button" id="${id}" class="ref-select wc-lb-btn" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-list" aria-labelledby="${id}-l ${id}"><span class="wc-lb-val" v-text="lbLabel('${id}', ${model})">${esc(options[0][1])}</span>${I.chevronDown}</button>
  <ul id="${id}-list" class="wc-lb-list" role="listbox" aria-labelledby="${id}-l" tabindex="-1" hidden>
    ${options.map(([v, l], i) => `<li id="${id}-o${i}" role="option" data-value="${esc(String(v))}" aria-selected="${i === 0}"${v === null ? ' aria-disabled="true"' : ''}>${esc(l)}</li>`).join('\n    ')}
  </ul>
</div>`;
}

export const SEEDS = [
  ['Storm', '#3b5bdb'], ['Cyan', '#22d3ee'], ['Violet', '#8b5cf6'], ['Rose', '#f43f5e'], ['Teal', '#0d9488'],
  ['Amber', '#f59e0b'], ['Emerald', '#059669'], ['Orange', '#ea580c'], ['Slate', '#475569'], ['Lime', '#84cc16'],
];

/**
 * The example theme picker: one seed color and one corner style shared by every
 * example on the site (component previews, live results, thumbnails, the page
 * builder). The choice lives in the TH store and is remembered in the browser.
 */
export function exPicker(id, { label = 'Theme', cls = '' } = {}) {
  const sw = SEEDS.slice(0, 8)
    .map(([n, h]) => `<button type="button" class="swatch" style="--swatch:${h}" @click="setEx({ seed: '${h}' })" :aria-pressed="TH.seed === '${h}' ? 'true' : 'false'" aria-pressed="false" aria-label="${n} ${h}" title="${n}"></button>`)
    .join('');
  return `<span class="ex-theme ${cls}" v-data>
  <button type="button" class="ex-btn" popovertarget="${id}" aria-label="Theme the examples" title="Theme every example on the page"><span class="ex-dot" aria-hidden="true" :style="{ '--swatch': TH.seed || 'var(--primary)' }"></span><span class="ex-btn-label">${esc(label)}</span></button>
  <span id="${id}" popover class="ex-pop" role="dialog" aria-label="Example theme">
    <span class="ex-pop-title">Theme every example</span>
    <span class="ex-row" role="group" aria-label="Seed color">
      <button type="button" class="swatch swatch-auto" @click="setEx({ seed: '' })" :aria-pressed="TH.seed ? 'false' : 'true'" aria-pressed="true" aria-label="Default seed" title="Default"></button>${sw}
    </span>
    <span class="ex-custom">${hueSlider('Any hue for the examples', 'setEx({ seed: $event.detail })')}<span>Any color, as <code v-text="'--seed: ' + (TH.seed || 'default')">--seed: default</code></span></span>
    <span class="ex-sub">Component corners</span>
    <span class="seg seg-sm" role="group" aria-label="Component corners">
      ${['sharp', 'default', 'round'].map((c) => `<button type="button" @click="setEx({ corners: '${c}' })" :aria-pressed="TH.corners === '${c}' ? 'true' : 'false'" aria-pressed="${c === 'default'}">${c[0].toUpperCase()}${c.slice(1)}</button>`).join('')}
    </span>
    <span class="ex-foot"><span>Remembered in this browser.</span><button type="button" class="link-btn" @click="setEx({ seed: '', corners: 'default' })">Reset</button></span>
  </span>
</span>`;
}

export const TOP_NAV = [
  ['Docs', 'docs/introduction.html', 'docs'],
  ['Components', 'components.html', 'components'],
  ['Utilities', 'utilities/layout.html', 'utilities'],
  ['Showcase', 'showcase.html', 'showcase'],
  ['Playground', 'playground.html', 'playground'],
  // Shown from xl up, where the bar has room for it; the sidebar and the landing page link it below.
  ['Why Monsoon', 'why.html', 'why', 'hidden xl:inline-block'],
];
export const GUIDE_FILES = new Set();

function isActiveTop(match) {
  const c = current();
  if (match === 'docs') return c.startsWith('docs/') || GUIDE_FILES.has(c) || c === 'classes.html';
  return c.startsWith(match);
}

/** Language menu: a button and a list of links (menu button pattern, arrow keys in site.js). */
function langMenu() {
  const cur = strings();
  return `<div class="wc-lang" data-lang-menu>
  <button type="button" class="icon-btn wc-lang-btn" aria-haspopup="true" aria-expanded="false" aria-controls="wc-lang-list" aria-label="${esc(L().language)}: ${esc(cur.name)}">${I.globe}<span>${cur.short}</span></button>
  <ul id="wc-lang-list" class="wc-lang-list" role="menu" aria-label="${esc(L().language)}" hidden>
    ${LANGS.map((l) => {
      const s = strings(l);
      const on = l === LANG && current() === homeOf(l);
      return `<li role="none"><a role="menuitem" href="${u(homeOf(l))}" hreflang="${l === 'pt' ? 'pt-BR' : l}" lang="${l === 'pt' ? 'pt-BR' : l}" data-lang="${l}"${on ? ' aria-current="page"' : ''}><span class="wc-lang-code">${s.short}</span>${esc(s.name)}</a></li>`;
    }).join('')}
    ${LANG === 'en' ? '' : `<li role="none" class="wc-lang-note">${esc(L().docsInEnglish)}</li>`}
  </ul>
</div>`;
}

function header() {
  const NAV = { docs: 'docs', components: 'components', utilities: 'utilities', showcase: 'showcase', playground: 'playground', why: 'why' };
  const link = ([text0, href, match, extra]) => {
    const text = L().nav[NAV[match]] || text0;
    const on = isActiveTop(match);
    return `<a href="${u(href)}" class="top-link${extra ? ` ${extra}` : ''}${on ? ' is-active' : ''}"${on ? ' aria-current="true"' : ''}>${text}</a>`;
  };
  // The star count is read at build time only: the page itself makes no API request.
  const stars = STATE.stars ? fmt(STATE.stars) : '';
  return `<a href="#main" class="skip-link">${esc(L().skip)}</a>
<header class="topbar" v-data>
  <div class="topbar-in">
    <button type="button" class="icon-btn nav-toggle" @click="S.nav = true" aria-label="${esc(L().openNav)}" aria-controls="site-nav">${I.menu}</button>
    <a href="${u(homeOf(LANG))}" class="brand" aria-label="${esc(L().home)}">${logo(28)}<span>Monsoon</span></a>
    <a href="${REPO}/blob/main/CHANGELOG.md" class="ver-badge" title="Changelog">v${VERSION}</a>
    <nav class="top-nav" aria-label="Main">${TOP_NAV.map(link).join('')}</nav>
    <div class="top-right">
      <button type="button" class="search-btn" @click="openSearch()" v-hotkey="mod+k" aria-label="${esc(L().searchAria)}" aria-haspopup="dialog">
        ${I.search}<span class="search-btn-label">${esc(L().search)}</span><span class="kbd-group" aria-hidden="true"><kbd>Ctrl</kbd><kbd>K</kbd></span>
      </button>
      <span class="author-top">${esc(L().madeBy)} <a href="${AUTHOR_GH}" rel="me noopener">Alexandre Kohler</a><a href="${AUTHOR_LI}" class="author-ic" rel="me noopener" aria-label="Alexandre Kohler on LinkedIn">${I.linkedin}</a></span>
      <style>@media(max-width:1180px){.sponsor-link{display:none!important}}</style><a class="gh-btn sponsor-link" href="https://github.com/sponsors/kwy404" rel="noopener" aria-label="Sponsor" title="Sponsor"><svg viewBox="0 0 24 24" width="20" height="20" style="fill:#ea4aaa;stroke:none" aria-hidden="true" focusable="false"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2.2 0 4 1.2 5.4 3.1 1.4-1.9 3.2-3.1 5.4-3.1 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg></a><a href="${REPO}" class="gh-btn" aria-label="Monsoon on GitHub">${I.github}<span class="gh-stars"><span class="gh-star">${I.star}</span><span>${stars || 'Star'}</span></span></a>
      ${langMenu()}
      ${themeButton()}
    </div>
  </div>
</header>`;
}

function searchDialog() {
  const scopes = [['all', 'All'], ['components', 'Components'], ['classes', 'Classes'], ['docs', 'Docs']];
  const tries = ['modal', 'dark mode', 'grid-cols', 'react', 'teal'];
  return `<dialog id="search" class="search-dlg" aria-label="Search the documentation" v-data="{ q: '', sel: 0, scope: 'all' }" @close="q = ''; sel = 0; scope = 'all'" @click.self="closeSearch()">
  <div class="search-panel">
    <div class="sd-field">
      ${I.search}
      <label for="search-input" class="sr-only">Search</label>
      <input id="search-input" type="text" v-model="q" @input="sel = 0" @keydown.down.prevent="sel = moveSel(q, sel, 1, scope)" @keydown.up.prevent="sel = moveSel(q, sel, -1, scope)" @keydown.enter.prevent="goSel(q, sel, scope)" placeholder="Search docs, components, classes or a color" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="search-list" aria-autocomplete="list" :aria-activedescendant="q ? 'sr-' + sel : ''">
      <button type="button" class="esc-key" @click="closeSearch()" aria-label="Close search">esc</button>
    </div>
    <div class="sd-scopes" role="group" aria-label="Show results from" v-show="q && results(q, 'all').total">
      ${scopes.map(([k, l]) => `<button type="button" class="sd-scope" @click="scope = '${k}'; sel = 0" :aria-pressed="scope === '${k}' ? 'true' : 'false'" aria-pressed="${k === 'all'}">${l}<span class="sd-count" v-text="results(q, 'all').counts.${k}"></span></button>`).join('')}
    </div>
    <div class="search-body" id="search-list" role="listbox" aria-label="Results">
      <div v-show="!q">
        <div v-show="!S.recent.length" class="search-empty"><p class="font-medium text-foreground">Search the whole site</p><p class="mt-1 text-sm">Try ${tries.map((t) => `<button type="button" class="link-btn" @click="q = '${t}'">${t}</button>`).join(', ')}. Small typos are fine.</p></div>
        <div v-show="S.recent.length">
          <div class="search-group"><span>Recent</span><button type="button" class="link-btn" @click="clearRecent()">Clear</button></div>
          <a v-for="r in S.recent" :key="r.url" :href="relUrl(r.url)" class="search-item" @click="remember(r)"><span class="si-icon">${I.clock}</span><span class="si-text"><span class="si-title" v-text="r.title"></span><span class="si-sub" v-text="r.group"></span></span></a>
        </div>
      </div>
      <div v-show="q">
        <p v-show="S.loading" class="search-empty">Loading the search index</p>
        <div v-show="!S.loading && !results(q, scope).total" class="search-empty">
          <p class="font-medium text-foreground">No results for "<span v-text="q"></span>"<span v-show="scope !== 'all'"> in <span v-text="scope"></span></span></p>
          <p class="mt-1 text-sm" v-show="scope !== 'all' && results(q, 'all').total"><button type="button" class="link-btn" @click="scope = 'all'">Show all <span v-text="results(q, 'all').total"></span> results</button></p>
          <p class="mt-1 text-sm" v-show="scope === 'all' && suggest(q)">Did you mean <button type="button" class="link-btn" @click="q = suggest(q); sel = 0" v-text="suggest(q)"></button>?</p>
          <p class="mt-1 text-sm" v-show="scope === 'all' && !suggest(q)">Search a component, a page or a class name such as px-4.</p>
        </div>
        <section v-for="g in results(q, scope).groups" :key="g.name">
          <div class="search-group"><span v-text="g.name"></span></div>
          <a v-for="it in g.items" :key="it.url" :id="'sr-' + it.i" :href="it.kind === 'action' ? '#' : relUrl(it.url)" class="search-item" :class="{ 'is-sel': it.i === sel, 'is-action': it.kind === 'action' }" :style="{ '--n': it.i }" role="option" :aria-selected="it.i === sel ? 'true' : 'false'" @mousemove="sel = it.i" @click="pick(it, $event)">
            <span class="si-icon" v-html="kindIcon(it.kind, it.color)"></span>
            <span class="si-text"><span class="si-title" v-html="it.html"></span><span class="si-sub" v-text="it.sub"></span></span>
            <span class="si-enter" aria-hidden="true">&#8629;</span>
          </a>
        </section>
      </div>
    </div>
    <div class="search-foot" aria-hidden="true">
      <span><kbd>&#8593;</kbd><kbd>&#8595;</kbd> navigate</span><span><kbd>&#8629;</kbd> open</span><span><kbd>esc</kbd> close</span><span><kbd>/</kbd> search from any page</span>
      <span class="search-foot-brand">${logo(16)} Monsoon search</span>
    </div>
  </div>
</dialog>`;
}

export const MORE = [
  ['graphemely', 'https://kwy404.github.io/graphemely/', 'Truncate, slice and count strings with emoji safely.'],
  ['edgegoat', 'https://kwy404.github.io/edgegoat/', 'Edge case test inputs for time zones, DST, unicode and numbers.'],
  ['vueleap', 'https://kwy404.github.io/vueleap/', 'Migrate Vue 2 to Vue 3 with one command.'],
  ['numberparrot', 'https://kwy404.github.io/numberparrot/', 'Parse localized number and currency strings.'],
  ['breakhound', 'https://kwy404.github.io/breakhound/', 'Find bugs in any JavaScript library automatically.'],
  ['Voodoo.js', 'https://kwy404.github.io/Voodoo.js/', 'JSX and reactivity from a plain HTML file.'],
  ['cookieowl', 'https://kwy404.github.io/cookieowl/', 'Free cookie consent banner for LGPD and GDPR that really blocks trackers.'],
  ['installkite', 'https://kwy404.github.io/installkite/', 'Make any website installable and offline capable.'],
  ['a11ymedic', 'https://kwy404.github.io/a11ymedic/', 'The accessibility checker that explains every problem and gives the exact fix.'],
  ['fontsketch', 'https://kwy404.github.io/fontsketch/', 'Turn your handwriting into a font, free in your browser.'],
  ['kastor', 'https://kwy404.github.io/kastor/', 'The TypeScript ORM for almost every database.'],
];

function footer() {
  const col = (title, links) => `
    <div>
      <h2 class="foot-title">${title}</h2>
      <ul class="foot-list">
        ${links.map(([t, h, d]) => `<li><a href="${u(h)}" class="foot-link"${d ? ` title="${esc(d)}"` : ''}>${t}</a></li>`).join('\n        ')}
      </ul>
    </div>`;
  return `
<footer class="site-foot">
  <div class="foot-in">
    <div class="foot-brand">
      <a href="${u(homeOf(LANG))}" class="brand">${logo(30)}<span>Monsoon</span></a>
      <p class="text-sm text-muted-foreground max-w-xs">${esc(L().footBlurb)}</p>
      <p class="text-sm text-muted-foreground wc-built">${L().builtWith}</p>
      <img src="${u('assets/mascot.svg')}" class="mascot-foot art-light" width="84" height="84" alt="" loading="lazy"><img src="${u('assets/mascot-dark.svg')}" class="mascot-foot art-dark" width="84" height="84" alt="" loading="lazy">
    </div>${col(esc(L().footDocs), [
      ['Introduction', 'docs/introduction.html'],
      ['Install from a CDN', 'docs/installation-cdn.html'],
      ['Install with npm', 'docs/installation-npm.html'],
      ['Purge CLI', 'docs/purge-cli.html'],
      ['Theming with --seed', 'docs/theming.html'],
      ['Class reference', 'classes.html'],
    ])}${col(esc(L().footBuild), [
      ['Components', 'components.html'],
      ['Utilities', 'utilities/layout.html'],
      ['Showcase', 'showcase.html'],
      ['Playground', 'playground.html'],
      ['Why Monsoon', 'why.html'],
      ['Changelog', `${REPO}/blob/main/CHANGELOG.md`],
      ['npm package', NPM],
    ])}${col(esc(L().footGuides), STATE.guides.slice(0, 6).map((g) => [g.short, `${g.slug}.html`]))}${col(esc(L().footMore), MORE)}
  </div>
  <div class="foot-bottom">
    <div class="foot-bottom-in">
      <p class="author-foot">${esc(L().license)} <a href="${AUTHOR_GH}" rel="me noopener">${I.github}<span>GitHub</span></a><a href="${AUTHOR_LI}" rel="me noopener">${I.linkedin}<span>LinkedIn</span></a></p>
      <p class="flex flex-wrap gap-4"><a href="${REPO}" class="hover:text-foreground">GitHub</a><a href="${NPM}" class="hover:text-foreground">npm</a><a href="${REPO}/issues" class="hover:text-foreground">Issues</a><a href="${u('sitemap.xml')}" class="hover:text-foreground">Sitemap</a></p>
    </div>
  </div>
</footer>`;
}

// ---- Breadcrumbs and JSON-LD ----

export function breadcrumbs(items) {
  return `<nav aria-label="Breadcrumb"><ol class="crumbs">${items
    .map(([name, href], i) =>
      i === items.length - 1 ? `<li aria-current="page">${esc(name)}</li>` : `<li><a href="${u(href)}">${esc(name)}</a></li>`,
    )
    .join('')}</ol></nav>`;
}

export const breadcrumbLd = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, href], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: href === 'index.html' ? SITE : new URL(href, SITE).href,
  })),
});

export const faqLd = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })),
});

/** FAQ list with native details elements in an exclusive group. */
export function faqList(faqs, { headingLevel = 3, name = 'faq' } = {}) {
  return `<div class="faq">
${faqs
  .map(
    ([q, a], i) => `  <details name="${name}"${i === 0 ? ' open' : ''}>
    <summary><h${headingLevel} class="faq-q">${md(q)}</h${headingLevel}><span class="faq-icon" aria-hidden="true"></span></summary>
    <div class="faq-a"><p>${md(a)}</p></div>
  </details>`,
  )
  .join('\n')}
</div>`;
}

// ---- Sidebar, table of contents, prev and next ----

function sideLink(item, cur) {
  const on = item.href === cur;
  return `<li><a href="${u(item.href)}" class="side-link${on ? ' is-active' : ''}"${on ? ' aria-current="page"' : ''}><span>${esc(item.label)}</span>${item.badge ? `<span class="side-badge">${esc(item.badge)}</span>` : ''}</a></li>`;
}

function contains(g, cur) {
  return g.items.some((it) => it.href === cur || (it.items && contains(it, cur)));
}

function sideGroup(group, cur) {
  const open = group.open || contains(group, cur);
  const items = group.items.map((it) => (it.items ? `<li>${sideGroup(it, cur)}</li>` : sideLink(it, cur))).join('');
  return `<details class="side-group${group.sub ? ' is-sub' : ''}"${open ? ' open' : ''}><summary>${group.icon ? `<span class="side-ic">${group.icon}</span>` : ''}<span class="side-label">${esc(group.title)}</span>${group.count ? `<span class="side-count">${group.count}</span>` : ''}<span class="side-chev">${I.chevron}</span></summary><ul>${items}</ul></details>`;
}

/** The left navigation: a sticky column on wide docs pages, a drawer everywhere else. */
export function sidebar() {
  const cur = current();
  return `<aside id="site-nav" class="site-nav" :class="{ 'is-open': S.nav }" v-data aria-label="Documentation">
  <div class="site-nav-head">
    <a href="${u('index.html')}" class="brand">${logo(26)}<span>Monsoon</span></a>
    <button type="button" class="icon-btn" @click="S.nav = false" aria-label="Close navigation">${I.close}</button>
  </div>
  <nav class="site-nav-scroll" aria-label="Sections">
    <ul class="side-top">${TOP_NAV.map(([t, h, m]) => `<li><a href="${u(h)}" class="side-link${isActiveTop(m) ? ' is-current' : ''}">${t}</a></li>`).join('')}</ul>
    ${STATE.nav.map((g) => sideGroup(g, cur)).join('\n    ')}
  </nav>
</aside>
<div class="scrim" v-data :class="{ 'is-open': S.nav }" @click="S.nav = false" aria-hidden="true"></div>`;
}

export function tocNav(items) {
  if (!items.length) return '';
  return `<nav class="doc-toc" aria-label="On this page" v-data v-scrollspy v-scrollspy-class="is-active" v-scroll-offset="100">
  <p class="doc-toc-title">On this page</p>
  <ul>
    ${items.map(([id, text, depth = 2]) => `<li${depth > 2 ? ' class="toc-sub"' : ''}><a href="#${id}">${esc(text)}</a></li>`).join('\n    ')}
  </ul>
</nav>
<a href="#main" class="toc-top">Back to top</a>`;
}

export function prevNext() {
  const cur = current();
  const i = STATE.flat.findIndex((x) => x.href === cur);
  if (i < 0) return '';
  const card = (x, dir) =>
    x
      ? `<a href="${u(x.href)}" class="pn-card is-${dir}" rel="${dir}"><span class="pn-dir">${dir === 'next' ? `Next ${I.arrowRight}` : `${I.arrowLeft} Previous`}</span><span class="pn-title">${esc(x.label)}</span><span class="pn-sec">${esc(x.section)}</span></a>`
      : '<span></span>';
  return `<nav class="prev-next" aria-label="Previous and next page">${card(STATE.flat[i - 1], 'prev')}${card(STATE.flat[i + 1], 'next')}</nav>`;
}

/** The documentation app shell: sidebar, article, table of contents. */
export function docsShell({ crumbs, kicker = '', title, lead = '', body, toc = [], meta = '', aside = '', editPath = '' }) {
  return `<div class="docs-layout">
${sidebar()}
<main id="main" class="docs-main" tabindex="-1">
  <div class="docs-grid">
    <article class="docs-article" id="article">
      <header class="doc-head">
        <div class="doc-head-row">${breadcrumbs(crumbs)}<button type="button" class="copy-page" v-data @click="copyPage()" aria-label="Copy this page as Markdown">${I.copy}<span>Copy page</span></button></div>
        ${kicker ? `<p class="kicker">${esc(kicker)}</p>` : ''}
        <h1 class="doc-title">${title}</h1>
        ${lead ? `<p class="doc-lead">${lead}</p>` : ''}
        ${meta}
      </header>
      <div class="doc-body">
${body}
      </div>
      <footer class="doc-foot">
        ${prevNext()}
        <p class="doc-edit">${editPath ? `<a href="${REPO}/blob/main/${editPath}">Edit this page on GitHub</a><span aria-hidden="true">&middot;</span>` : ''}<span>Updated <time datetime="${LASTMOD}">December 4, 2026</time></span></p>
      </footer>
    </article>
    <aside class="docs-aside">
      ${tocNav(toc)}
      ${aside}
    </aside>
  </div>
</main>
</div>`;
}

// ---- Page ----

const FONTS = 'https://fonts.googleapis.com/css2?family=Gloock&family=Onest:wght@400..800&family=Spline+Sans+Mono:wght@400..600&display=swap';
const hrefOf = (path) => (path === 'index.html' ? SITE : new URL(path.replace(/index\.html$/, ''), SITE).href);
const bcp = (l) => (l === 'pt' ? 'pt-BR' : l);

export function page({ path, title, description, body, layout = 'docs', jsonld = [], ogType = 'website', image = 'assets/og.png', imageAlt, head = '', noindex = false, alternates = null }) {
  const url = hrefOf(path);
  const S = strings();
  const alt0 = alternates
    ? `${LANGS.map((l) => `<link rel="alternate" hreflang="${bcp(l)}" href="${hrefOf(alternates(l))}">`).join('\n')}\n<link rel="alternate" hreflang="x-default" href="${hrefOf(alternates('en'))}">\n`
    : '';
  const img = new URL(image, SITE).href;
  const alt = imageAlt || 'Monsoon utility-first CSS framework with Mo the red panda painted in watercolor, one stylesheet from a CDN and a theme from one seed color';
  const ld = jsonld.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': jsonld }).replace(/</g, '\\u003c')}</script>` : '';
  const html = `<!doctype html>
<html lang="${bcp(LANG)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${THEME_HEAD}
<script src="${uv('seasons.js')}"></script>
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta name="author" content="Alexandre Kohler">
<meta name="theme-color" content="#eef0ec" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#10151d" media="(prefers-color-scheme: dark)">
${alt0}<meta property="og:type" content="${ogType}">
<meta property="og:locale" content="${S.ogLocale}">
<meta property="og:site_name" content="Monsoon">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${img}">
<meta name="twitter:image:alt" content="${esc(alt)}">
<link rel="icon" href="${u('assets/favicon.svg')}" type="image/svg+xml">
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${uv('monsoon.min.css')}">
<link rel="stylesheet" href="${uv('site.css')}">
<script src="${VOODOO}" data-manual defer></script>
<script type="module" src="${uv('site.js')}"></script>
${head}${ld}
</head>
<body class="antialiased bg-background text-foreground layout-${layout}" data-root="${PREFIX || './'}" data-lang="${LANG}">
${wcDefs()}
${header()}
${layout === 'docs' ? body : `${sidebar()}\n<main id="main" tabindex="-1">\n${body}\n</main>`}
${footer()}
${searchDialog()}
</body>
</html>
`;
  return html.replace(/[ \t]+$/gm, '');
}
