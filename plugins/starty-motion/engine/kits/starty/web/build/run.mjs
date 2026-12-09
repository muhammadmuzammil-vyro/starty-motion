import { createServer } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
const app = path.resolve(import.meta.dirname, '../..');
const react = (await import('@vitejs/plugin-react')).default;
const s = await createServer({ configFile: false, root: app, logLevel: 'error', appType: 'custom',
  server: { middlewareMode: true, hmr: false, ws: false },
  resolve: { alias: { '@': path.join(app, 'src') } },
  plugins: [react()], ssr: { noExternal: [/^@repo\//] } });
try {
  const m = await s.ssrLoadModule(path.join(import.meta.dirname, process.argv[2])); const o = m.out ?? m.result;
  // CSS modules the parts use: their hashed class names are not in starty.ai's CSS, so compile each with the same names
  o.css = '';
  for (const id of [...s.moduleGraph.idToModuleMap.keys()].filter(i => /\.module\.css$/.test(i)))
    o.css += `/* ${path.relative(app, id)} */\n${(await s.ssrLoadModule(id + '?inline')).default}\n`;
  // ?inline numbers each class by a different line than the SSR render (_block_1e9hs_1 vs _block_1e9hs_14):
  // rename every class to the exact name the parts use, matched on local name + file hash
  const used = new Map(JSON.stringify(o.parts).match(/_[A-Za-z]\w*?_[a-z0-9]{5}_\d+/g)?.map(c => [c.replace(/_\d+$/, ''), c]) ?? []);
  o.css = o.css.replace(/\._([A-Za-z]\w*?)_([a-z0-9]{5})_\d+/g, (m, l, h) => '.' + (used.get(`_${l}_${h}`) ?? m.slice(1)));
  if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify(o, null, 1));
  console.log(JSON.stringify({ ok: Object.keys(o.parts || o), errors: o.errors, meta: o.meta }, null, 1));
} catch (e) { console.error('ERR', e.message.split('\n').slice(0, 6).join('\n')); }
await s.close();
