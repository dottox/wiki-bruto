import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve('dist');
const base = (process.env.SITE_BASE ?? '/bruto-wiki').replace(/\/$/, '');
const htmlFiles = [];
function walk(dir) { for (const entry of fs.readdirSync(dir, { withFileTypes: true })) { const file = path.join(dir, entry.name); if (entry.isDirectory()) walk(file); else if (file.endsWith('.html')) htmlFiles.push(file); } }
walk(root);
const failures = [];
const pages = new Map();
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const ids = new Set();
  for (const match of html.matchAll(/\sid="([^"]+)"/g)) {
    if (ids.has(match[1])) failures.push(`${path.relative(root, file)}: duplicate anchor ${match[1]}`);
    ids.add(match[1]);
  }
  pages.set(file, { html, ids });
}
for (const [file, { html }] of pages) {
  const current = `${base}/${path.relative(root, path.dirname(file)).split(path.sep).join('/')}/`.replace(/\/+/g, '/');
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const target = match[1].replaceAll('&amp;', '&');
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(target)) continue;
    let url;
    try { url = new URL(target, `https://wiki.invalid${current}`); } catch { failures.push(`${path.relative(root, file)}: invalid URL ${target}`); continue; }
    let pathname;
    try { pathname = decodeURIComponent(url.pathname); } catch { failures.push(`${path.relative(root, file)}: invalid encoding ${target}`); continue; }
    if (base && pathname !== base && !pathname.startsWith(base + '/')) { failures.push(`${path.relative(root,file)}: missing base in ${target}`); continue; }
    const relative = pathname.slice(base.length).replace(/^\//, '');
    let dest = path.resolve(root, relative);
    if (dest !== root && !dest.startsWith(root + path.sep)) { failures.push(`${path.relative(root,file)}: outside output ${target}`); continue; }
    if (fs.existsSync(dest) && fs.statSync(dest).isDirectory()) dest = path.join(dest, 'index.html');
    if (!fs.existsSync(dest)) { failures.push(`${path.relative(root,file)}: missing ${target}`); continue; }
    if (url.hash && pages.has(dest)) {
      let anchor;
      try { anchor = decodeURIComponent(url.hash.slice(1)); } catch { failures.push(`${path.relative(root,file)}: invalid anchor ${target}`); continue; }
      if (!pages.get(dest).ids.has(anchor)) failures.push(`${path.relative(root,file)}: missing anchor ${target}`);
    }
  }
}
if (failures.length) { console.error(failures.slice(0, 60).join('\n')); console.error(`${failures.length} invalid links or anchors`); process.exitCode = 1; } else console.log(`Validated internal links and anchors in ${htmlFiles.length} HTML files.`);
