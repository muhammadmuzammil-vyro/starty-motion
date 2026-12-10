#!/usr/bin/env node
// Headless render loop: Chrome paints every frame, ffmpeg stitches the MP4.
//
//   node render.mjs films/demo/film.json            render stale scenes, then the film
//   node render.mjs films/demo/film.json --only 02-cards   re-render named scenes
//   node render.mjs films/demo/film.json --draft    half-res, fast encode, for review
//   node render.mjs scene.html --seconds 3          one scene on its own
//   node render.mjs scene.html --start 4 --seconds 2  frames 4.0–6.0 s of a scene (segment rendering)
//
// Scene contract: the page defines window.render(t, duration), t in seconds.
// It must be a pure function of t: no CSS transitions/animations, no timers, no Date.
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { pathToFileURL, fileURLToPath } from 'node:url';

const { values: o, positionals: [input] } = parseArgs({
  allowPositionals: true,
  options: {
    only: { type: 'string' }, force: { type: 'boolean' }, draft: { type: 'boolean' },
    seconds: { type: 'string' }, start: { type: 'string' }, out: { type: 'string' },
    fps: { type: 'string' }, w: { type: 'string' }, h: { type: 'string' }, scale: { type: 'string' },
  },
});
if (!input) { console.error('usage: node render.mjs <film.json | scene.html> [--draft] [--only a,b] [--force]'); process.exit(1); }

const LIB = path.join(path.dirname(fileURLToPath(import.meta.url)), 'lib');
const mtime = f => (fs.existsSync(f) ? fs.statSync(f).mtimeMs : 0);
const libTime = () => Math.max(...fs.readdirSync(LIB).map(f => mtime(path.join(LIB, f))));

function ffmpeg(args, { stdin = false } = {}) {
  const p = spawn('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', ...args],
    { stdio: [stdin ? 'pipe' : 'ignore', 'inherit', 'inherit'] });
  p.done = new Promise((res, rej) => p.on('close', c => (c ? rej(new Error(`ffmpeg exited ${c}`)) : res())));
  return p;
}

async function renderScene(browser, { file, frames, fps, w, h, out, draft, scale, start = 0 }) {
  const duration = frames / fps;
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: draft ? 0.5 : (scale || 1) }); // 2 = same layout, 4K pixels
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  page.on('requestfailed', r => errors.push(`failed to load ${r.url()}`));

  await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (!(await page.evaluate(() => typeof window.render === 'function')))
    throw new Error(`${file}: page must define window.render(t, duration)`);

  const enc = ffmpeg(['-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
    '-c:v', 'libx264', '-preset', draft ? 'ultrafast' : 'medium', '-crf', '16',
    '-pix_fmt', 'yuv420p', '-r', String(fps), out], { stdin: true });

  const t0 = Date.now();
  for (let i = 0; i < frames; i++) {
    await page.evaluate(([t, d]) => window.render(t, d), [start + i / fps, duration]);
    const png = await page.screenshot({ type: 'png' });
    // Wall-clock motion would make frames depend on capture speed: refuse it.
    // Animations paused at scene time (Kit.sync) are deterministic; only running ones are refused.
    const live = await page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length);
    if (live) throw new Error(`${path.basename(file)} frame ${i}: ${live} CSS animation/transition running. Drive everything from render(t).`);
    if (errors.length) throw new Error(`${path.basename(file)} frame ${i}: ${errors.join(' | ')}`);
    if (!enc.stdin.write(png)) await once(enc.stdin, 'drain');
  }
  enc.stdin.end();
  await enc.done;
  await page.close();
  console.log(`  ${path.basename(out)}  ${frames}f in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}

const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL ?? 'chrome', args: ['--allow-file-access-from-files'] }) // local fonts and SVGs from file:// pages;
try {
  if (input.endsWith('.html')) {
    const fps = +(o.fps ?? 30);
    await renderScene(browser, {
      file: path.resolve(input), frames: Math.round(+(o.seconds ?? 3) * fps), fps,
      w: +(o.w ?? 1920), h: +(o.h ?? 1080), draft: o.draft, scale: +(o.scale ?? 1), start: +(o.start ?? 0),
      out: path.resolve(o.out ?? input.replace(/\.html$/, '.mp4')),
    });
  } else {
    const filmPath = path.resolve(input);
    const dir = path.dirname(filmPath);
    const film = JSON.parse(fs.readFileSync(filmPath, 'utf8'));
    const { fps = 30, w = 1920, h = 1080, bpm } = film;
    const outDir = path.join(dir, 'out', o.draft ? 'draft' : 'final');
    fs.mkdirSync(path.join(outDir, 'scenes'), { recursive: true });
    const only = o.only?.split(',');

    // Cut points are computed on the cumulative timeline, so rounding never drifts off the beat.
    let cum = 0;
    const list = [];
    for (const s of film.scenes) {
      const len = s.beats != null ? s.beats * 60 / bpm : s.seconds;
      if (!(len > 0)) throw new Error(`${s.file}: give "beats" (with film "bpm") or "seconds"`);
      const frames = Math.round((cum + len) * fps) - Math.round(cum * fps);
      cum += len;
      const file = path.resolve(dir, s.file);
      const name = path.basename(s.file, '.html');
      const out = path.join(outDir, 'scenes', `${name}@${frames}f.mp4`);
      const stale = o.force || mtime(out) < Math.max(mtime(file), libTime());
      if (only ? only.includes(name) : stale) await renderScene(browser, { file, frames, fps, w, h, out, draft: o.draft });
      list.push(out);
    }

    const listFile = path.join(outDir, 'concat.txt');
    fs.writeFileSync(listFile, list.map(f => `file '${f.replaceAll("'", "'\\''")}'`).join('\n'));
    const audio = film.audio && path.resolve(dir, film.audio);
    const filmOut = path.join(outDir, 'film.mp4');
    await ffmpeg(['-f', 'concat', '-safe', '0', '-i', listFile,
      ...(audio ? ['-i', audio, '-c:a', 'aac', '-b:a', '192k', '-shortest'] : []),
      '-c:v', 'copy', '-movflags', '+faststart', filmOut]).done;
    console.log(`film → ${filmOut}  (${cum.toFixed(2)}s)`);
  }
} finally {
  await browser.close();
}
