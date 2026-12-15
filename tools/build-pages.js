// Builds one shareable page per project (work/<slug>.html) from project.html,
// with that project's title, description and picture filled in for link previews.
// Run: node tools/build-pages.js   (the GitHub Action runs it when data/site.js changes)
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
global.window = {};
require(path.join(root, 'data/site.js'));
const S = window.SITE;
const SITE_URL = 'https://www.rany.co/';
const tpl = fs.readFileSync(path.join(root, 'project.html'), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const setMeta = (html, attr, key, value) =>
  html.replace(new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`), `$1${esc(value)}$2`);

const out = path.join(root, 'work');
fs.mkdirSync(out, { recursive: true });
const keep = new Set();
for (const p of S.projects.filter((x) => !x.hidden)) {
  const cover = String(p.cover || (p.media[0] && (p.media[0].img || p.media[0].video)) || 'assets/img/og.jpg').replace(/\.mp4$/i, '.jpg');
  const title = `${p.title} — Rany Bechara`;
  const desc = p.summary || 'A personal CG project by Rany Bechara.';
  let html = tpl.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  html = html.replace('<head>', '<head>\n  <base href="../">');
  html = setMeta(html, 'name', 'description', desc);
  html = setMeta(html, 'property', 'og:title', title);
  html = setMeta(html, 'property', 'og:description', desc);
  html = setMeta(html, 'property', 'og:url', `${SITE_URL}work/${p.slug}.html`);
  html = setMeta(html, 'property', 'og:image', SITE_URL + cover);
  html = html.replace(/\s*<meta property="og:image:(width|height)"[^>]*>/g, '');
  html = html.replace('<script src="data/site.js">', `<script>window.PROJECT = ${JSON.stringify(p.slug)};</script>\n  <script src="data/site.js">`);
  html = html.replace(/href="#/g, `href="work/${p.slug}.html#`);
  const file = `${p.slug}.html`;
  keep.add(file);
  fs.writeFileSync(path.join(out, file), html);
}
for (const f of fs.readdirSync(out)) if (f.endsWith('.html') && !keep.has(f)) fs.unlinkSync(path.join(out, f));
// Sitemap for Google: the main pages plus every project page
const pages = ['', 'projects.html', 'cv.html', ...[...keep].sort().map((f) => `work/${f}`)];
fs.writeFileSync(path.join(root, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages.map((u) => `  <url><loc>${SITE_URL}${u}</loc></url>`).join('\n') + '\n</urlset>\n');
console.log(`Built ${keep.size} project pages in work/ and sitemap.xml`);
