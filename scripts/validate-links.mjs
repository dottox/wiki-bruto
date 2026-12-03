import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve('dist');
const base = (process.env.SITE_BASE ?? '/bruto-wiki').replace(/\/$/, '');
const htmlFiles = [];
function walk(dir) { for (const entry of fs.readdirSync(dir, { withFileTypes: true })) { const file = path.join(dir, entry.name); if (entry.isDirectory()) walk(file); else if (file.endsWith('.html')) htmlFiles.push(file); } }
walk(root);
const failures = [];
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const target = match[1].replaceAll('&amp;', '&');
    if (!target.startsWith('/') || target.startsWith('//')) continue;
    const pathname = decodeURI(target.split(/[?#]/)[0]);
    if (base && pathname !== base && !pathname.startsWith(base + '/')) { failures.push(`${path.relative(root,file)}: missing base in ${target}`); continue; }
    const relative = pathname.slice(base.length).replace(/^\//, '');
    let dest = path.join(root, relative);
    if (fs.existsSync(dest) && fs.statSync(dest).isDirectory()) dest = path.join(dest, 'index.html');
    if (!fs.existsSync(dest)) failures.push(`${path.relative(root,file)}: missing ${target}`);
  }
}
if (failures.length) { console.error(failures.slice(0, 60).join('\n')); console.error(`${failures.length} broken links`); process.exitCode = 1; } else console.log(`Validated internal links in ${htmlFiles.length} HTML files.`);
