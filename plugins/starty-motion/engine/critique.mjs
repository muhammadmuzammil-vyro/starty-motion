#!/usr/bin/env node
// Self-critique input: for each video, write contact sheets (4 frames/s) and list dead stretches
// (no visible change for >= 0.4 s). Claude reads the sheets, scores the scene, and re-renders.
//
//   node critique.mjs films/demo/out/draft/scenes/*.mp4
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ff = args => new Promise((res, rej) => {
  const p = spawn('ffmpeg', ['-hide_banner', '-nostats', ...args], { stdio: ['ignore', 'ignore', 'pipe'] });
  let err = '';
  p.stderr.on('data', d => (err += d));
  p.on('close', c => (c ? rej(new Error(err.slice(-800))) : res(err)));
});

const report = [];
for (const video of process.argv.slice(2)) {
  const base = video.replace(/\.mp4$/, '');
  const dir = path.dirname(video);
  for (const f of fs.readdirSync(dir)) if (f.startsWith(path.basename(base) + '-sheet-')) fs.rmSync(path.join(dir, f));

  // Each sheet: 6x4 tiles read left to right, 4 per second, so tile n (from 0) on sheet k is at (24k + n) / 4 s.
  await ff(['-y', '-loglevel', 'error', '-i', video, '-vf', 'fps=4,scale=400:-1,tile=6x4:padding=6:color=white',
    `${base}-sheet-%02d.png`]);
  const sheets = fs.readdirSync(dir).filter(f => f.startsWith(path.basename(base) + '-sheet-')).map(f => path.join(dir, f));

  const log = await ff(['-loglevel', 'info', '-i', video, '-vf', 'freezedetect=n=-60dB:d=0.4', '-map', '0:v', '-f', 'null', '-']);
  const starts = [...log.matchAll(/freeze_start: ([\d.]+)/g)].map(m => +m[1]);
  const ends = [...log.matchAll(/freeze_end: ([\d.]+)/g)].map(m => +m[1]);
  const dead = starts.map((s, i) => ({ from: s, to: ends[i] ?? 'end' }));

  report.push({ video, sheets, dead });
}
console.log(JSON.stringify(report, null, 2));
