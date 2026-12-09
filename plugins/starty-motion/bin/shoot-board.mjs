#!/usr/bin/env node
// Storyboard shooter.  node shoot-board.mjs films/<name>
// Reads films/<name>/board.html: <body data-title="..." data-sub="..."> with one <section data-i data-t data-title data-notes>
// per key frame, each holding one 1920x1080 element with class "f". Writes frames/NN.png and sheet.png (4 columns,
// number, title, timing and motion notes under each frame) for approval.
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'fs';
import { join, resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
const here = resolve(process.argv[2] || '.');
const font = join(dirname(fileURLToPath(import.meta.url)), '../engine/assets/fonts/GoogleSansFlex-Variable.ttf');
mkdirSync(join(here, 'frames'), { recursive: true });
const b = await chromium.launch({ channel: 'chrome', args: ['--allow-file-access-from-files'] });
const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
const errs = []; pg.on('pageerror', e => errs.push(e.message));
await pg.goto('file://' + join(here, 'board.html'));
await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(600);
const head = await pg.evaluate(() => ({ title: document.body.dataset.title || 'Storyboard', sub: document.body.dataset.sub || '' }));
const meta = [];
for (const s of await pg.$$('section')) {
  const m = await s.evaluate(e => ({ ...e.dataset }));
  await (await s.$('.f')).screenshot({ path: join(here, 'frames', String(m.i).padStart(2, '0') + '.png') });
  meta.push(m);
}
const esc = t => String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const cards = meta.map(m => `<div class="c"><img src="frames/${String(m.i).padStart(2, '0')}.png"><div class="h"><b>${m.i}</b><span>${esc(m.title)}</span><em>${esc(m.t)} s</em></div><p>${esc(m.notes)}</p></div>`).join('');
writeFileSync(join(here, 'sheet.html'), `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:G;src:url("file://${font}")}
body{margin:0;background:#f4f4f1;font-family:G;color:#0f0f0f;width:2400px;padding:60px 70px;box-sizing:border-box}
h1{font-weight:400;letter-spacing:-.045em;font-size:64px;margin:0}
.sub{font-size:22px;color:#5d5d5d;margin:10px 0 40px;max-width:1900px;line-height:1.4}
.g{display:grid;grid-template-columns:repeat(4,1fr);gap:34px 28px}
.c img{width:100%;border-radius:10px;display:block;box-shadow:0 2px 10px rgba(0,0,0,.08)}
.h{display:flex;align-items:baseline;gap:10px;margin-top:12px;font-size:21px}
.h b{background:#c9f04f;border-radius:6px;padding:1px 8px;font-weight:500}.h span{font-weight:500;letter-spacing:-.02em}
.h em{margin-left:auto;font-style:normal;color:#8a8a8a;font-size:18px}
p{font-size:16.5px;line-height:1.42;color:#4a4a4a;margin:6px 0 0}
</style><h1>${esc(head.title)}</h1><div class="sub">${esc(head.sub)}</div><div class="g">${cards}</div>`);
const sp = await b.newPage({ viewport: { width: 2400, height: 1000 } });
await sp.goto('file://' + join(here, 'sheet.html'));
await sp.evaluate(() => document.fonts.ready); await sp.waitForTimeout(400);
await sp.screenshot({ path: join(here, 'sheet.png'), fullPage: true });
await b.close();
if (errs.length) console.error('page errors:\n' + errs.join('\n'));
console.log(`${meta.length} frames → ${join(here, 'sheet.png')}`);
