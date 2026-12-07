// Checks the reference articles behind the Imam, Hudud and Duat entries for changes.
// Compares each article (title + text) with tools/sources-snapshot.json and reports
// what is new, changed or removed since the snapshot was saved.
//
//   node tools/check-sources.mjs          report only (exit code 1 when something changed)
//   node tools/check-sources.mjs --save   report, then save the current state as the new snapshot
//   node tools/check-sources.mjs --text <slug>   print the current text of one article
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url));
const SNAP = path.join(here, 'sources-snapshot.json');
const API = 'https://misbah.info/wp-json/wp/v2/posts';
const CATS = [[33, 'Aimmat Tahereen'], [16, 'Hudud Kiram'], [32, 'Duat Mutlaqeen']];

const strip = h => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '')
  .replace(/<br\s*\/?>|<\/p>|<\/h\d>|<\/li>|<\/div>/g, '\n').replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&#\d+;|&\w+;/g, ' ').replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();

async function fetchCat(id) {
  const out = [];
  for (let page = 1; ; page++) {
    const r = await fetch(`${API}?categories=${id}&per_page=100&page=${page}&_fields=id,slug,link,title,modified,content`, { headers: { 'User-Agent': 'Mozilla/5.0 (source-check)' } });
    if (!r.ok) { if (page > 1 && r.status === 400) break; throw new Error('HTTP ' + r.status + ' for category ' + id); }
    const rows = await r.json(); out.push(...rows);
    if (page >= +(r.headers.get('x-wp-totalpages') || 1)) break;
  }
  return out;
}

const now = {}, texts = {};
for (const [id, name] of CATS) {
  for (const p of await fetchCat(id)) {
    const title = strip(p.title.rendered), text = strip(p.content.rendered);
    texts[p.slug] = title + '\n' + text;
    now[p.id] = { cat: name, slug: p.slug, link: p.link, title, modified: p.modified, hash: crypto.createHash('sha1').update(title + '\n' + text).digest('hex') };
  }
}

const ti = process.argv.indexOf('--text');
if (ti > 0) { console.log(texts[process.argv[ti + 1]] || 'No article with that slug.'); process.exit(0); }

const old = fs.existsSync(SNAP) ? JSON.parse(fs.readFileSync(SNAP, 'utf8')).articles : null;
const added = [], changed = [], removed = [];
if (old) {
  for (const [id, a] of Object.entries(now)) {
    if (!old[id]) added.push(a); else if (old[id].hash !== a.hash) changed.push(a);
  }
  for (const [id, a] of Object.entries(old)) if (!now[id]) removed.push(a);
}
const line = a => `  [${a.cat}] ${a.title} — ${a.link}`;
console.log(`${Object.keys(now).length} articles checked` + (old ? '' : ' (no snapshot yet)'));
if (added.length) console.log('NEW:\n' + added.map(line).join('\n'));
if (changed.length) console.log('CHANGED:\n' + changed.map(line).join('\n'));
if (removed.length) console.log('REMOVED:\n' + removed.map(line).join('\n'));
const dirty = added.length + changed.length + removed.length;
if (old && !dirty) console.log('No changes since the snapshot.');
if (process.argv.includes('--save') || !old) {
  fs.writeFileSync(SNAP, JSON.stringify({ saved: new Date().toISOString().slice(0, 10), articles: now }, null, 1) + '\n');
  console.log('Snapshot saved.');
}
process.exit(old && dirty && !process.argv.includes('--save') ? 1 : 0);
