// Renders assets/og.png (1200x630) from the watercolor art with headless Chrome.
// Usage: CHROME=/path/to/chrome node docs/_build/render-og.mjs . assets/og.png
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const repo = process.argv[2];
const out = process.argv[3];
const art = await import(pathToFileURL(join(repo, 'docs/_build/art-wc.mjs')).href);
const html = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gloock&family=Onest:wght@400;600&family=Spline+Sans+Mono:wght@500&display=swap">
<style>
:root{--wc-sheet:#f8f9f6;--wc-ink:#1f2733;--wc-rose:#d1336b;--wc-gamboge:#e9a21b;--wc-cerulean:#2a7fb8;--wc-sienna:#c4532d;--wc-cream:#fbf6ea;--wc-seed:#14806a;--wc-blend:multiply}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#eef0ec;color:#1f2733;font-family:Onest,sans-serif;position:relative}
.wash{position:absolute;border-radius:50%;filter:blur(40px);opacity:.55}
.w1{left:-120px;top:-160px;width:620px;height:460px;background:#9fcdbf}
.w2{left:360px;top:420px;width:520px;height:320px;background:#f2c7d4}
.w3{right:-80px;top:-60px;width:460px;height:420px;background:#bcd8ec}
.txt{position:absolute;left:72px;top:92px;width:600px}
.k{font:500 20px 'Spline Sans Mono',monospace;letter-spacing:.14em;color:#14806a;text-transform:uppercase}
h1{font:400 92px/1 Gloock,serif;margin:22px 0 26px;letter-spacing:-.01em}
h1 span{background:linear-gradient(transparent 62%,rgba(20,128,106,.32) 62%,rgba(20,128,106,.32) 88%,transparent 88%)}
p{font-size:27px;line-height:1.45;color:#3b4552;max-width:560px}
.pill{position:absolute;left:72px;bottom:64px;font:500 18px 'Spline Sans Mono',monospace;background:#f8f9f6;border:2px dashed #b9c2bb;border-radius:12px;padding:12px 18px}
.paper{position:absolute;right:70px;top:58px;width:430px;height:500px;background:#f8f9f6;rotate:2deg;box-shadow:0 18px 40px rgba(31,39,51,.16);padding:18px}
.paper svg{width:100%;height:100%}
.tape{position:absolute;width:130px;height:32px;background:rgba(233,162,27,.36);top:-14px;left:150px;rotate:-6deg}
</style></head><body>${art.wcDefs()}
<div class="wash w1"></div><div class="wash w2"></div><div class="wash w3"></div>
<div class="txt"><div class="k">monsooncss ${JSON.parse(readFileSync(join(repo, 'package.json'), 'utf8')).version}</div><h1>Style anything.<br><span>Build nothing.</span></h1>
<p>Utility-first CSS in one file from a CDN. A whole theme from one color, dark mode and 167 native components.</p></div>
<div class="pill">&lt;link href="cdn.jsdelivr.net/npm/monsooncss"&gt;</div>
<div class="paper"><div class="tape"></div>${art.heroPainting()}</div>
</body></html>`;
const file = join(mkdtempSync(join(tmpdir(), 'og')), 'og.html');
writeFileSync(file, html);
const port = 9700 + Math.floor(Math.random() * 200);
const ch = spawn(process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'ogc'))}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 80 && !ws; i++) { try { const l = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); const pg = l.find((x) => x.type === 'page'); if (pg) { ws = new WebSocket(pg.webSocketDebuggerUrl); break; } } catch {} await sleep(150); }
await new Promise((r) => (ws.readyState === 1 ? r() : ws.addEventListener('open', r)));
let id = 0; const pend = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: pathToFileURL(file).href });
await sleep(4000);
const s = await send('Page.captureScreenshot', { format: 'png' });
writeFileSync(out, Buffer.from(s.result.data, 'base64'));
ws.close(); ch.kill(); process.exit(0);
