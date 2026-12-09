// Shoots every <section> of board.html to frames/NN.png, then builds sheet.png (4 columns, captions under each frame).
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
const here = dirname(fileURLToPath(import.meta.url));
mkdirSync(join(here, 'frames'), { recursive: true });
const b = await chromium.launch({ channel: 'chrome', args: ['--allow-file-access-from-files'] });
const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await pg.goto('file://' + join(here, 'board.html'));
await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(600);
const secs = await pg.$$('section');
const meta = [];
for (const s of secs) {
  const m = await s.evaluate(e => ({ ...e.dataset }));
  const f = await s.$('.f');
  await f.screenshot({ path: join(here, 'frames', String(m.i).padStart(2, '0') + '.png') });
  meta.push(m);
}
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const cards = meta.map(m => `<div class="c"><img src="frames/${String(m.i).padStart(2, '0')}.png"><div class="h"><b>${m.i}</b><span>${esc(m.title)}</span><em>${m.t} s</em></div><p>${esc(m.notes)}</p></div>`).join('');
writeFileSync(join(here, 'sheet.html'), `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:G;src:url("../../assets/fonts/GoogleSansFlex-Variable.ttf")}
body{margin:0;background:#f4f4f1;font-family:G;color:#0f0f0f;width:2400px;padding:60px 70px;box-sizing:border-box}
h1{font-weight:400;letter-spacing:-.045em;font-size:64px;margin:0}
.sub{font-size:22px;color:#5d5d5d;margin:10px 0 40px;letter-spacing:-.01em;max-width:1900px;line-height:1.4}
.g{display:grid;grid-template-columns:repeat(4,1fr);gap:34px 28px}
.c img{width:100%;border-radius:10px;display:block;box-shadow:0 2px 10px rgba(0,0,0,.08)}
.h{display:flex;align-items:baseline;gap:10px;margin-top:12px;font-size:21px}
.h b{background:#c9f04f;border-radius:6px;padding:1px 8px;font-weight:500}
.h span{font-weight:500;letter-spacing:-.02em}
.h em{margin-left:auto;font-style:normal;color:#8a8a8a;font-size:18px}
p{font-size:16.5px;line-height:1.42;color:#4a4a4a;margin:6px 0 0}
</style><h1>Starty MCP · v2 "Night shift": storyboard</h1>
<div class="sub">Same script as v1, new treatment: dark key with hard cuts, giant kinetic type, macro close-ups of single components, and the Starty horizon in a dark key as the signature. New beats from MCP launch references: a setup card, all four agents at once, the build as the hero, answers as giant numbers. 38 s · 1080p30 · real UI only (starty-web composer, Claude, Codex, Hermes and OpenClaw desktop apps).</div>
<div class="g">${cards}</div>`);
const sp = await b.newPage({ viewport: { width: 2400, height: 1000 } });
await sp.goto('file://' + join(here, 'sheet.html'));
await sp.evaluate(() => document.fonts.ready); await sp.waitForTimeout(500);
await sp.screenshot({ path: join(here, 'sheet.png'), fullPage: true });
await b.close();
console.log(meta.length, 'frames → sheet.png');
